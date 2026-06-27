import os
import logging
from verification_engine.config import settings

logger = logging.getLogger(__name__)

chromadb = None
embedding_functions = None

def _init_chroma():
    global chromadb, embedding_functions
    if chromadb is None:
        try:
            import chromadb as _chromadb
            from chromadb.utils import embedding_functions as _ef
            chromadb = _chromadb
            embedding_functions = _ef
        except ImportError as e:
            raise RuntimeError(f"ChromaDB not installed: {e}")

def _get_collection(candidate_id: str):
    _init_chroma()
    db_path = os.getenv("CHROMA_DB_PATH", str(settings.RUNTIME_DIR / "db"))
    client  = chromadb.PersistentClient(path=db_path)
    ef      = embedding_functions.SentenceTransformerEmbeddingFunction(
                  model_name="all-MiniLM-L6-v2"
              )
    collection = client.get_or_create_collection(
        name=f"candidate_{candidate_id}",
        embedding_function=ef
    )
    return collection

def ingest_context(extracted_profile: dict, verification: dict, survey_qa: list, profile: dict):
    profile_id = profile.get("id", "unknown")
    logger.info(f"Ingesting data for candidate_id={profile_id} ...")
    collection = _get_collection(profile_id)

    jobs_text = " | ".join(
        f"{j.get('role','?')} at {j.get('employer','?')} ({j.get('start','?')} to {j.get('end','?')})"
        for j in extracted_profile.get("jobs", [])
    ) or "No jobs listed"

    flags_text    = ", ".join(extracted_profile.get("document_flags", [])) or "none"
    anomalies_text = ", ".join(extracted_profile.get("anomalies", []))      or "none"

    chunks = {
        "personal": (
            f"Candidate: {extracted_profile.get('full_name', '?')}. "
            f"Specialty: {extracted_profile.get('specialty', '?')}. "
            f"License: {extracted_profile.get('license_number', 'none')} "
            f"issued by {extracted_profile.get('license_issuer', '?')}, "
            f"expires {extracted_profile.get('license_expiry', '?')}. "
            f"Graduated from {extracted_profile.get('institution', '?')} "
            f"in {extracted_profile.get('graduation_year', '?')}."
        ),
        "jobs": (
            f"Work history: {jobs_text}."
        ),
        "document_check": (
            f"Document flags: {flags_text}. "
            f"Anomalies: {anomalies_text}. "
            f"OCR confidence: {extracted_profile.get('ocr_confidence', 0)}. "
            f"Name match: {extracted_profile.get('declared_name_match')}. "
            f"Specialty match: {extracted_profile.get('specialty_match')}. "
            f"License expired: {extracted_profile.get('license_expired')}."
        ),
        "web_verification": (
            f"Web verification: "
            f"University '{extracted_profile.get('institution','?')}' confirmed: {verification.get('university_confirmed')}. "
            f"Location: {verification.get('university_location', 'unknown')}. "
            f"Relevant faculty: {verification.get('university_has_relevant_faculty')}. "
            f"Employer '{jobs_text[:60]}' confirmed: {verification.get('employer_confirmed')}. "
            f"Employer location: {verification.get('employer_location', 'unknown')}. "
            f"Specialty department present: {verification.get('employer_has_specialty')}. "
            f"Flags: {', '.join(verification.get('scraper_flags', [])) or 'none'}."
        ),
    }

    professors = verification.get("university_known_professors", [])
    if professors:
        prof_lines = []
        for p in professors:
            line = (
                f"- {p.get('name','?')}: {p.get('role','?')}, "
                f"Department of {p.get('department','?')} "
                f"(confidence: {p.get('confidence','?')})"
            )
            prof_lines.append(line)
        chunks["web_professors"] = (
            f"Known professors/faculty at {extracted_profile.get('institution','?')}:\n"
            + "\n".join(prof_lines)
        )

    subjects = verification.get("university_core_subjects", [])
    if subjects:
        chunks["web_curriculum"] = (
            f"Core curriculum at {extracted_profile.get('institution','?')}:\n"
            + "\n".join(f"- {s}" for s in subjects)
        )

    for item in survey_qa:
        qid      = item.get("id", "sq?")
        question = item.get("question", "")
        answer   = item.get("answer", "")
        category = item.get("category", "general")
        chunks[f"survey_{qid}"] = (
            f"Survey {qid} ({category}):\n"
            f"Question: {question}\n"
            f"Candidate answered: {answer}"
        )

    ids       = list(chunks.keys())
    documents = list(chunks.values())

    try:
        existing = collection.get(ids=ids)
        if existing["ids"]:
            collection.delete(ids=existing["ids"])
    except Exception:
        pass

    collection.add(documents=documents, ids=ids)
    logger.info(f"Stored {len(ids)} chunks.")

def retrieve(query: str, candidate_id: str, n: int = 4) -> list:
    collection = _get_collection(candidate_id)
    results    = collection.query(query_texts=[query], n_results=min(n, collection.count()))
    return results["documents"][0] if results["documents"] else []

def get_full_context(candidate_id: str) -> str:
    collection = _get_collection(candidate_id)
    all_docs   = collection.get()
    if not all_docs["documents"]:
        return ""
    return "\n\n".join(all_docs["documents"])
