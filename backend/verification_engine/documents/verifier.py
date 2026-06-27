import json
import logging
import re
from openai import OpenAI
from verification_engine.config import settings
from verification_engine.config.prompts import VERIFIER_SYSTEM_PROMPT, VERIFIER_USER_PROMPT_TEMPLATE

logger = logging.getLogger(__name__)

def _parse_json_response(text: str) -> dict:
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            pass
    return {}

def verify_web(extracted_profile: dict, profile: dict) -> dict:
    """
    Uses Perplexity Sonar (live web search) to deeply verify the candidate's profile.
    Returns structured intelligence including professors, curriculum, and locations.
    """
    if not settings.OPENROUTER_API_KEY:
        logger.warning("OPENROUTER_API_KEY not set. Skipping web verification.")
        return _empty_verification()

    client = OpenAI(base_url=settings.OPENROUTER_BASE_URL, api_key=settings.OPENROUTER_API_KEY)

    university      = extracted_profile.get("institution") or "unknown"
    specialty       = extracted_profile.get("specialty") or profile.get("specialty", "unknown")
    profession      = profile.get("profession", "unknown")
    jobs            = extracted_profile.get("jobs") or []
    employer        = jobs[0].get("employer") if jobs else "unknown"
    graduation_year = extracted_profile.get("graduation_year") or "unknown"

    user_prompt = VERIFIER_USER_PROMPT_TEMPLATE.format(
        university=university,
        profession=profession,
        specialty=specialty,
        employer=employer,
        graduation_year=graduation_year
    )

    logger.info("Calling perplexity/sonar with deep research prompt ...")
    try:
        response = client.chat.completions.create(
            model="perplexity/sonar",
            messages=[
                {"role": "system", "content": VERIFIER_SYSTEM_PROMPT.strip()},
                {"role": "user",   "content": user_prompt.strip()}
            ],
            max_tokens=2048,
            temperature=0.1
        )
        raw = response.choices[0].message.content
        result = _parse_json_response(raw)

        if not result:
            logger.warning("Could not parse JSON. Using fallback.")
            return _empty_verification()

        # Ensure required keys exist
        result.setdefault("university_confirmed", None)
        result.setdefault("university_location", None)
        result.setdefault("university_has_relevant_faculty", None)
        result.setdefault("university_core_subjects", [])
        result.setdefault("university_known_professors", [])
        result.setdefault("employer_confirmed", None)
        result.setdefault("employer_location", None)
        result.setdefault("employer_has_specialty", None)
        result.setdefault("web_sources", [])
        result.setdefault("scraper_flags", [])

        n_profs    = len(result.get("university_known_professors", []))
        n_subjects = len(result.get("university_core_subjects", []))
        logger.info(f"Found {n_profs} professor(s), {n_subjects} core subject(s).")

        return result

    except Exception as e:
        logger.error(f"Web Verifier ERROR: {e}")
        return _empty_verification()

def _empty_verification() -> dict:
    return {
        "university_confirmed": None,
        "university_location": None,
        "university_has_relevant_faculty": None,
        "university_core_subjects": [],
        "university_known_professors": [],
        "employer_confirmed": None,
        "employer_location": None,
        "employer_has_specialty": None,
        "web_sources": [],
        "scraper_flags": ["web_verification_skipped"]
    }
