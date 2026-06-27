import logging
from lawyers.models import Lawyer

def run_verification(lawyer_id: int) -> dict:
    """
    Synchronous wrapper to run the verification engine.
    Designed to be queue-ready. Call with `run_verification.delay(lawyer_id)` 
    once a task queue (like Celery/Django-Q) is set up.
    """
    try:
        lawyer = Lawyer.objects.get(id=lawyer_id)
    except Lawyer.DoesNotExist:
        return {"status": "error", "message": f"Lawyer {lawyer_id} not found."}
    
    try:
        from verification_engine.core.engine import VerificationEngine
    except ImportError as e:
        return {"status": "error", "message": f"Verification Engine not found or failed to import: {e}"}
    
    profile = {
        "id": lawyer.id,
        "name": lawyer.user.get_full_name() or lawyer.user.username,
        "profession": lawyer.profession,
        "specialty": lawyer.specialty,
        "metadata": {}
    }
    
    documents = []
    if lawyer.certificate_file:
        documents.append(lawyer.certificate_file.path)
        
    engine = VerificationEngine(log_level=logging.DEBUG)
    
    try:
        report = engine.verify(
            profile=profile,
            documents=documents,
            survey_answers=None
        )
        
        verdict = report.get("final_verdict", "manual_review")
        valid_statuses = [choice[0] for choice in Lawyer.VERIFICATION_STATUS_CHOICES]
        if verdict not in valid_statuses:
            verdict = "manual_review"
            
        lawyer.verification_status = verdict
        lawyer.verification_score = report.get("confidence_score")
        lawyer.verification_report = report
        lawyer.save()
        
        return {"status": "success", "report": report}
        
    except Exception as e:
        logging.error(f"Verification pipeline failed: {e}")
        return {"status": "error", "message": str(e)}
