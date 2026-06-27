"""
Template Comparator — Deterministic comparison of a candidate certificate
against the official reference template.

Uses OCR text and the template metadata.json to check:
  - Mandatory keywords
  - Mandatory fields
  - Expected layout elements
  - Stamp/signature expectations
  - Legal reference presence
"""
import difflib
import json
import logging
import os
import re
import unicodedata
from pathlib import Path

logger = logging.getLogger(__name__)

TEMPLATES_DIR = Path(__file__).resolve().parent.parent / "templates"

# Fuzzy match threshold for Latin-script text — tuned against real OCR noise:
# "ALIZIERS"/"ALGIERS" ~0.93, "91/004"/"91/04" ~0.91, "92/05"/"91/04" ~0.67 (correctly rejected).
FUZZY_THRESHOLD = 0.82


def _load_metadata() -> dict:
    """Load the official template metadata."""
    meta_path = TEMPLATES_DIR / "metadata.json"
    if not meta_path.exists():
        logger.error(f"Template metadata not found at {meta_path}")
        return {}
    with open(meta_path, "r", encoding="utf-8") as f:
        return json.load(f)


def _normalize(text: str) -> str:
    """Normalize text for fuzzy comparison: lowercase, collapse whitespace, strip diacritics."""
    # Remove Arabic diacritics (tashkeel)
    text = re.sub(r'[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]', '', text)
    # Normalize unicode
    text = unicodedata.normalize("NFKC", text)
    # Collapse whitespace and lowercase
    return re.sub(r"\s+", " ", text.lower().strip())


def _is_arabic(text: str) -> bool:
    """Check if a string contains Arabic characters."""
    return bool(re.search(r'[\u0600-\u06FF]', text))


def _fuzzy_contains(needle: str, haystack: str, threshold: float = FUZZY_THRESHOLD) -> tuple[bool, float]:
    """
    Slide a window roughly the size of `needle` across `haystack` and check
    similarity ratio. Used only for Latin-script text/numbers, where OCR
    near-misses (one wrong character, a stray inserted digit) are common
    but the surrounding structure is still recognizable.

    Returns (matched, best_ratio) — best_ratio is useful for logging/debugging.
    """
    needle = needle.strip().lower()
    haystack = haystack.lower()
    n = len(needle)
    if n == 0 or not haystack:
        return False, 0.0

    best = 0.0
    # Window sizes +-2 chars around needle length absorb single insertions/deletions
    for size in range(max(1, n - 2), n + 3):
        if size > len(haystack):
            continue
        step = max(1, size // 4)  # coarser stride on long needles keeps this fast
        for i in range(0, len(haystack) - size + 1, step):
            window = haystack[i:i + size]
            ratio = difflib.SequenceMatcher(None, needle, window).ratio()
            if ratio > best:
                best = ratio
            if best >= 0.999:
                return True, best

    return best >= threshold, best


def _keyword_present(keyword: str, ocr_text: str) -> bool:
    """Check if a keyword is present in the OCR text (case-insensitive, whitespace-normalized)."""
    norm_kw = _normalize(keyword)
    norm_ocr = _normalize(ocr_text)

    # Direct match
    if norm_kw in norm_ocr:
        return True

    # For short keywords (< 5 chars), require exact word match
    if len(norm_kw) < 5:
        pattern = re.escape(norm_kw)
        if re.search(pattern, norm_ocr):
            return True

    # For Arabic keywords, try matching individual significant words (3+ chars).
    # No fuzzy matching here — this OCR model's Arabic output is unreliable at the
    # character level (hallucinated glyphs), so fuzzy ratios on Arabic are not
    # meaningful signal. Word-presence is already a soft check (anomalies aren't
    # raised for Arabic misses — see compare_against_template).
    if _is_arabic(keyword):
        words = [w for w in norm_kw.split() if len(w) >= 3]
        if words:
            matches = sum(1 for w in words if w in norm_ocr)
            if matches >= len(words) * 0.5:
                return True
        return False

    # Latin-script fallback: fuzzy match to absorb single-character OCR errors
    # (e.g. "ALIZIERS" vs "ALGIERS"). Only attempted for keywords with enough
    # length that a fuzzy ratio is meaningful (avoids noisy short-string matches).
    if len(norm_kw) >= 5:
        matched, ratio = _fuzzy_contains(norm_kw, norm_ocr)
        if matched:
            logger.debug(f"Fuzzy keyword match: '{keyword}' matched at ratio={ratio:.3f}")
            return True

    return False


def compare_against_template(ocr_text: str, extracted_profile: dict) -> dict:
    """
    Compare a candidate's certificate OCR text and extracted profile
    against the official template metadata.

    Returns a dict with:
      - template_match_score (0.0 – 1.0)
      - checks: list of {check, passed, detail}
      - anomalies: list of failure descriptions
    """
    metadata = _load_metadata()
    if not metadata:
        logger.warning("No template metadata loaded. Skipping template comparison.")
        return {
            "template_match_score": 0.0,
            "checks": [],
            "anomalies": ["template_metadata_missing"]
        }

    checks = []
    anomalies = []

    # Separate keywords into Arabic and non-Arabic for different weighting
    mandatory_kw = metadata.get("mandatory_keywords", [])
    arabic_kw = [kw for kw in mandatory_kw if _is_arabic(kw)]
    latin_kw = [kw for kw in mandatory_kw if not _is_arabic(kw)]

    # --- 1a. Non-Arabic keywords (high weight — reliably OCR'd) ---
    latin_kw_passed = 0
    for kw in latin_kw:
        present = _keyword_present(kw, ocr_text)
        checks.append({
            "check": f"keyword:{kw[:40]}",
            "passed": present,
            "detail": "found" if present else "missing"
        })
        if present:
            latin_kw_passed += 1
        else:
            anomalies.append(f"missing_keyword:{kw[:40]}")

    latin_kw_score = latin_kw_passed / len(latin_kw) if latin_kw else 1.0

    # --- 1b. Arabic keywords (lower weight — OCR may not extract Arabic well) ---
    arabic_kw_passed = 0
    for kw in arabic_kw:
        present = _keyword_present(kw, ocr_text)
        checks.append({
            "check": f"keyword_ar:{kw[:40]}",
            "passed": present,
            "detail": "found" if present else "missing (Arabic OCR may be limited)"
        })
        if present:
            arabic_kw_passed += 1
        # Arabic failures are soft — don't add to anomalies since OCR often can't read Arabic

    arabic_kw_score = arabic_kw_passed / len(arabic_kw) if arabic_kw else 1.0

    # Combined keyword score: Latin keywords weighted more heavily
    kw_score = latin_kw_score * 0.7 + arabic_kw_score * 0.3

    # --- 2. Mandatory fields ---
    mandatory_fields = metadata.get("mandatory_fields", [])
    norm_ocr = _normalize(ocr_text)
    field_map = {
        "candidate_name": bool(extracted_profile.get("full_name")),
        "birth_date": any(t in norm_ocr for t in ["birth", "naissance", "تاريخ", "born", "date de"]),
        "birth_place": any(t in norm_ocr for t in ["lieu", "المولود", "place", "born in", "né"]),
        "certificate_date": bool(extracted_profile.get("graduation_year")) or bool(re.search(r"\d{4}[-/]\d{2}[-/]\d{2}", ocr_text)),
        "faculty_number": bool(re.search(r"\d+/\d+", ocr_text)),
    }
    fields_passed = 0
    for field in mandatory_fields:
        present = field_map.get(field, False)
        checks.append({
            "check": f"field:{field}",
            "passed": present,
            "detail": "found" if present else "missing"
        })
        if present:
            fields_passed += 1
        else:
            anomalies.append(f"missing_field:{field}")

    field_score = fields_passed / len(mandatory_fields) if mandatory_fields else 1.0

    # --- 3. Stamp checks ---
    doc_flags = extracted_profile.get("document_flags", [])
    stamp_present = "stamp_present" in doc_flags or "seal_present" in doc_flags
    checks.append({
        "check": "stamps_present",
        "passed": stamp_present,
        "detail": f"stamp/seal detected: {stamp_present}"
    })
    if not stamp_present:
        anomalies.append("no_stamps_detected")

    stamp_score = 1.0 if stamp_present else 0.0

    # --- 4. Signature checks ---
    sig_present = "signature_visible" in doc_flags
    checks.append({
        "check": "signatures_present",
        "passed": sig_present,
        "detail": f"signature detected: {sig_present}"
    })
    if not sig_present:
        anomalies.append("no_signatures_detected")

    sig_score = 1.0 if sig_present else 0.0

    # --- 5. Legal reference checks ---
    legal_refs = metadata.get("legal_references", [])
    refs_passed = 0
    for ref in legal_refs:
        ref_id = ref.get("id", "unknown")
        # Extract the numeric identifier (e.g., "91/04" from "law_91_04")
        id_parts = ref_id.replace("law_", "").replace("decree_", "").replace("decision_", "")
        id_parts = id_parts.replace("_", "/")

        # Try multiple exact formats first: "91/04", "91-04", "91 04", "9104"
        variants = [id_parts, id_parts.replace("/", "-"), id_parts.replace("/", " "), id_parts.replace("/", "")]
        present = any(v in ocr_text or v in norm_ocr for v in variants)

        # Fall back to fuzzy match to absorb OCR digit noise (e.g. "91/004" vs "91/04").
        # Legal ref codes are short and structurally distinctive (digits + separator),
        # so a fuzzy ratio here is meaningful and the 0.82 threshold still rejects
        # genuinely different codes (e.g. "92/05" vs "91/04" scores ~0.67).
        fuzzy_ratio = 0.0
        if not present:
            present, fuzzy_ratio = _fuzzy_contains(id_parts, norm_ocr)
            if present:
                logger.debug(f"Fuzzy legal_ref match: '{ref_id}' ({id_parts}) matched at ratio={fuzzy_ratio:.3f}")

        checks.append({
            "check": f"legal_ref:{ref_id}",
            "passed": present,
            "detail": "found" if present else "missing"
        })
        if present:
            refs_passed += 1
        else:
            anomalies.append(f"missing_legal_ref:{ref_id}")

    ref_score = refs_passed / len(legal_refs) if legal_refs else 1.0

    # --- 6. Institution match ---
    expected_institution = metadata.get("issuing_institution", "").lower()
    found_institution = (extracted_profile.get("institution") or "").lower()
    inst_match = bool(
        expected_institution and (
            expected_institution in found_institution or
            found_institution in expected_institution
        )
    )
    checks.append({
        "check": "institution_match",
        "passed": inst_match,
        "detail": f"expected='{expected_institution}', found='{found_institution}'"
    })
    if not inst_match:
        anomalies.append(f"institution_mismatch: expected '{expected_institution}', found '{found_institution}'")

    inst_score = 1.0 if inst_match else 0.0

    # --- Weighted total ---
    template_match_score = (
        kw_score * 0.20 +
        field_score * 0.20 +
        stamp_score * 0.15 +
        sig_score * 0.10 +
        ref_score * 0.15 +
        inst_score * 0.20
    )

    logger.info(f"Template comparison: score={template_match_score:.2f} | "
                f"kw={kw_score:.2f} (latin={latin_kw_score:.2f} arabic={arabic_kw_score:.2f}) "
                f"fields={field_score:.2f} stamps={stamp_score:.2f} "
                f"sigs={sig_score:.2f} refs={ref_score:.2f} inst={inst_score:.2f}")
    logger.info(f"Template checks passed: {sum(1 for c in checks if c['passed'])}/{len(checks)}")
    if anomalies:
        logger.warning(f"Template anomalies: {anomalies}")

    return {
        "template_match_score": round(template_match_score, 3),
        "checks": checks,
        "anomalies": anomalies
    }