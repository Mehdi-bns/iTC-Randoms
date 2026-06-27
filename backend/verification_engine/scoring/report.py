import json
import logging
import os
from verification_engine.config import settings

logger = logging.getLogger(__name__)

def generate_report(profile: dict, extracted_profile: dict, verification: dict, transcript: dict, expr_summary: dict, scores: dict) -> dict:
    profile_id = profile.get("id", "unknown_candidate")
    
    report = {
        "profile_id": profile_id,
        "profile_info": profile,
        "generated_at": transcript.get("completed_at"),
        "verdict": scores["verdict"],
        "confidence_score": int(scores["final_score"] * 100),
        "score_breakdown": {
            "document_score": round(scores["doc_score"], 3),
            "template_score": round(scores.get("template_score", 0.0), 3),
            "interview_score": round(scores["interview_score"], 3),
            "expression_score": round(scores["expression_score"], 3),
            "final_weighted": round(scores["final_score"], 3)
        },
        "document_validity": {
            "name_match": extracted_profile.get("declared_name_match"),
            "license_valid": not extracted_profile.get("license_expired"),
            "specialty_match": extracted_profile.get("specialty_match"),
            "university_confirmed": verification.get("university_confirmed"),
            "employer_confirmed": verification.get("employer_confirmed"),
            "anomalies": scores["anomalies"]
        },
        "template_validation": extracted_profile.get("template_result", {}),
        "interview_assessment": {
            "consistency_evaluation": scores["consistency_eval"].get("assessment"),
            "red_flags": scores["red_flags"]
        },
        "expression_summary": expr_summary
    }

    out_path = os.path.join(settings.RUNTIME_DIR, "reports", f"{profile_id}_report.json")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w") as f:
        json.dump(report, f, indent=2)
        
    logger.info(f"Report saved to {out_path}")
    return report
