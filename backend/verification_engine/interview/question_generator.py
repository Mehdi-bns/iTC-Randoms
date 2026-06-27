import json
import logging
import os
import re
from openai import OpenAI
from verification_engine.config import settings
from verification_engine.config.prompts import SURVEY_GEN_PROMPT

logger = logging.getLogger(__name__)

def _parse_json_response(text: str):
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    match = re.search(r"\[.*\]", text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            pass
    return []

def generate_survey_questions(profile: dict, extracted_profile: dict) -> list:
    """
    Returns a list of 3 survey question dicts:
    [{"id":"sq1","text":"...","category":"...","purpose":"..."}]
    """
    specialty  = profile.get("specialty") or extracted_profile.get("specialty") or "their field"
    employer   = (extracted_profile.get("jobs") or [{}])[0].get("employer") or "their workplace"
    name       = profile.get("name") or extracted_profile.get("full_name") or "the candidate"
    profession = profile.get("profession") or "professional"

    if not settings.NVIDIA_API_KEY:
        logger.warning("NVIDIA_API_KEY not set. Returning defaults.")
        return _default_questions(specialty, employer)

    client = OpenAI(base_url=settings.NVIDIA_BASE_URL, api_key=settings.NVIDIA_API_KEY)

    prompt = SURVEY_GEN_PROMPT.format(
        name=name,
        profession=profession,
        specialty=specialty,
        employer=employer
    )

    logger.info("Generating survey questions ...")
    try:
        response = client.chat.completions.create(
            model=os.getenv("NVIDIA_SURVEY_MODEL", "meta/llama-3.3-70b-instruct"),
            messages=[{"role": "user", "content": prompt}],
            max_tokens=1024,
            temperature=0.5
        )
        raw = response.choices[0].message.content
        result = _parse_json_response(raw)

        if not result or len(result) < 3:
            logger.warning("Could not parse questions. Using defaults.")
            return _default_questions(specialty, employer)

        return result[:3]

    except Exception as e:
        logger.error(f"Survey Gen ERROR: {e}")
        return _default_questions(specialty, employer)

def _default_questions(specialty: str, employer: str) -> list:
    return [
        {
            "id": "sq1",
            "text": f"Describe your main area of expertise within {specialty} and what you focus on most in your daily practice.",
            "category": "specialty_expertise",
            "purpose": "Self-description of expertise to probe during voice interview"
        },
        {
            "id": "sq2",
            "text": f"During your time at {employer}, what was a challenging project or case that shaped your approach?",
            "category": "work_experience",
            "purpose": "A specific work story to follow up on during voice interview"
        },
        {
            "id": "sq3",
            "text": f"How would you describe your methodology when presented with a complex situation in {specialty}?",
            "category": "methodology",
            "purpose": "Process description to probe consistency in voice interview"
        }
    ]
