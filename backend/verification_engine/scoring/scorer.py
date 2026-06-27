import logging
from verification_engine.interview.evaluator import llm_evaluate_consistency

logger = logging.getLogger(__name__)

def calculate_score(extracted_profile: dict, verification: dict, transcript: dict, survey_qa: list, expr_summary: dict) -> dict:
    logger.info(f"Calculating final score...")
    
    # 1. Document Score (35%)
    doc_score = 0.0
    if extracted_profile.get("declared_name_match"):         doc_score += 0.20
    flags = extracted_profile.get("document_flags", [])
    if "stamp_present" in flags:                   doc_score += 0.10
    if "signature_visible" in flags or "structure_match" in flags: doc_score += 0.10
    if verification.get("university_confirmed"):   doc_score += 0.20
    if verification.get("employer_confirmed"):     doc_score += 0.20
    
    doc_score = min(1.0, doc_score)

    # 2. Template Score (20%)
    template_result = extracted_profile.get("template_result", {})
    template_score = float(template_result.get("template_match_score", 0.0))

    # 3. Interview Score (30%)
    consistency_eval = llm_evaluate_consistency(survey_qa, transcript)
    interview_score = float(consistency_eval.get("consistency_score", 0.5))

    # 4. Expression Score (15%)
    stress_ratio = 0.0
    if expr_summary:
        total_stress = sum(t.get("stress_ratio", 0) for t in expr_summary.values())
        stress_ratio = total_stress / len(expr_summary)
    
    expression_score = max(0.0, 1.0 - (stress_ratio * 2))

    # Final Weighted Score
    final_score = (
        doc_score * 0.35 +
        template_score * 0.20 +
        interview_score * 0.30 +
        expression_score * 0.15
    )
    
    # Verdict Logic
    anomalies = extracted_profile.get("anomalies", [])
    red_flags = consistency_eval.get("red_flags", [])
    
    # Template failures are severe
    template_anomalies = [a for a in anomalies if a.startswith("template:")]
    
    if final_score >= 0.75 and not template_anomalies and extracted_profile.get("declared_name_match"):
        verdict = "VERIFIED"
    elif final_score >= 0.45:
        verdict = "NEEDS_MANUAL_REVIEW"
    else:
        verdict = "REJECTED"

    logger.info(f"Score breakdown: doc={doc_score:.2f} template={template_score:.2f} "
                f"interview={interview_score:.2f} expression={expression_score:.2f} → final={final_score:.2f}")

    return {
        "verdict": verdict,
        "final_score": final_score,
        "doc_score": doc_score,
        "template_score": template_score,
        "interview_score": interview_score,
        "expression_score": expression_score,
        "consistency_eval": consistency_eval,
        "anomalies": anomalies,
        "red_flags": red_flags
    }
