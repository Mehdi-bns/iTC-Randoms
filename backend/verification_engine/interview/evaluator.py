import json
import logging
import os
import re
from openai import OpenAI
from verification_engine.config import settings
from verification_engine.config.prompts import EVALUATOR_PROMPT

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
    return {"consistency_score": 0.5, "red_flags": ["failed_to_parse_llm_eval"], "assessment": "unknown"}

def llm_evaluate_consistency(survey_qa: list, transcript: dict) -> dict:
    """Uses LLM to evaluate consistency between written survey and spoken interview."""
    if not settings.NVIDIA_API_KEY:
        logger.warning("NVIDIA_API_KEY not set. Returning default consistency.")
        return {"consistency_score": 0.5, "red_flags": ["no_api_key"], "assessment": "unknown"}
        
    client = OpenAI(base_url=settings.NVIDIA_BASE_URL, api_key=settings.NVIDIA_API_KEY)
    
    prompt = EVALUATOR_PROMPT.format(
        survey_qa=json.dumps(survey_qa, indent=2),
        transcript=json.dumps(transcript.get("turns", []), indent=2)
    )

    try:
        response = client.chat.completions.create(
            model=os.getenv("NVIDIA_EVALUATOR_MODEL", "meta/llama-3.3-70b-instruct"),
            messages=[{"role": "user", "content": prompt}],
            max_tokens=512,
            temperature=0.1
        )
        raw = response.choices[0].message.content
        return _parse_json_response(raw)
    except Exception as e:
        logger.error(f"ERROR in consistency eval: {e}")
        return {"consistency_score": 0.5, "red_flags": ["llm_error"], "assessment": "unknown"}
