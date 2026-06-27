import logging
import os
from verification_engine.config import settings

logger = logging.getLogger(__name__)

def run_pipeline(profile: dict, pdf_paths: list[str], survey_answers: list[dict] | None = None) -> dict:
    from verification_engine.documents.pdf_to_images import pdf_to_images
    from verification_engine.documents.ocr import run_ocr
    from verification_engine.documents.extractor import extract_profile
    from verification_engine.documents.authenticity import visual_check_documents
    from verification_engine.documents.template_comparator import compare_against_template
    from verification_engine.documents.verifier import verify_web
    from verification_engine.interview.question_generator import generate_survey_questions
    from verification_engine.interview.interview_manager import run_interview
    from verification_engine.biometrics.emotion import EmotionStream
    from verification_engine.scoring.scorer import calculate_score
    from verification_engine.scoring.report import generate_report
    from verification_engine.shared.utils import ingest_context, get_full_context

    logger.info("="*60)
    logger.info(" AI VERIFICATION PIPELINE ")
    logger.info("="*60)
    
    profile_id = profile.get("id", "unknown")
    logger.info(f"Processing Profile: {profile.get('name')} ({profile_id})")
    
    # 1. PDF to Images
    logger.info("[1/10] Converting PDFs to images...")
    images_output_dir = os.path.join(settings.RUNTIME_DIR, "images", profile_id)
    doc_images = pdf_to_images(pdf_paths, profile_id, images_output_dir)
    all_image_paths = []
    for d in doc_images:
        all_image_paths.extend(d["pages"])
        
    # 2. OCR
    logger.info("[2/10] Running OCR...")
    ocr_text = run_ocr(all_image_paths)
    if not ocr_text.strip():
        logger.warning("[run_ocr] OCR returned no text.")
    
    # 3. Vision Extraction
    logger.info("[3/10] Extracting structured profile...")
    extracted_profile = extract_profile(all_image_paths, ocr_text, profile)

    # 4. Visual Stamp / Signature Check
    logger.info("[4/10] Running visual document check...")
    visual_check_documents(all_image_paths, extracted_profile)

    # 5. Template Comparison (deterministic)
    logger.info("[5/10] Comparing against official template...")
    template_result = compare_against_template(ocr_text, extracted_profile)
    extracted_profile["template_result"] = template_result
    # Merge template anomalies into the profile anomalies
    existing_anomalies = list(extracted_profile.get("anomalies", []))
    for ta in template_result.get("anomalies", []):
        prefixed = f"template:{ta}"
        if prefixed not in existing_anomalies:
            existing_anomalies.append(prefixed)
    extracted_profile["anomalies"] = existing_anomalies
        
    # 6. Web Verification
    logger.info("[6/10] Verifying via web search...")
    verification = verify_web(extracted_profile, profile)
    
    # 7. Survey Questions
    logger.info("[7/10] Fetching / generating survey questions...")
    if not survey_answers:
        survey_answers = generate_survey_questions(profile, extracted_profile)
        # Mock answers if not provided
        for q in survey_answers:
            q["answer"] = "Mock answer provided by system."
    
    # 8. RAG Ingest
    logger.info("[8/10] Ingesting into vector DB...")
    ingest_context(extracted_profile, verification, survey_answers, profile)
    rag_context = get_full_context(profile_id)
    
    # 9. Emotion Stream (Background) + Voice Interview
    logger.info("[9/10] Starting emotion stream & voice interview...")
    expr_stream = EmotionStream()
    expr_stream.start()
    
    transcript = run_interview(profile, rag_context, use_real_audio=False)
    
    expr_stream.stop()
    expr_summary = expr_stream.get_summary()
    
    # 10. Final Evaluation & Scoring
    logger.info("[10/10] Evaluating final verdict...")
    scores = calculate_score(extracted_profile, verification, transcript, survey_answers, expr_summary)
    
    report = generate_report(profile, extracted_profile, verification, transcript, expr_summary, scores)
    
    logger.info("\n" + "="*60)
    logger.info(f" FINAL VERDICT: {report['verdict']} ")
    logger.info(f" Confidence Score: {report['confidence_score']}/100")
    logger.info("="*60 + "\n")

    return report
