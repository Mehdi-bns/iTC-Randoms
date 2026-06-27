import logging

class VerificationEngine:
    """
    Main entry point for the AI Verification Engine.
    """
    
    def __init__(self, log_level=logging.INFO):
        logging.basicConfig(
            level=log_level,
            format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
            datefmt="%H:%M:%S"
        )
        self.logger = logging.getLogger(self.__class__.__name__)
        self.logger.info("Verification Engine initialized.")

    def verify(self, profile: dict, documents: list[str], survey_answers: list[dict] | None = None) -> dict:
        """
        Run the complete verification workflow.

        Args:
            profile (dict): Generic profile info dictionary.
                Example: {"id": "123", "name": "John Doe", "profession": "Doctor", "specialty": "Cardiology", "metadata": {}}
            documents (list[str]): List of absolute paths to PDF documents.
            survey_answers (list[dict], optional): Pre-answered survey questions.

        Returns:
            dict: The final report containing verdict and score.
        """
        self.logger.info(f"Starting verification for profile: {profile.get('id')}")
        try:
            from verification_engine.core.workflow import run_pipeline
            report = run_pipeline(profile, documents, survey_answers)
            return report
        except Exception as e:
            self.logger.error(f"Verification pipeline failed: {e}")
            raise
