import base64
import json
import logging
import re
from openai import OpenAI
from verification_engine.config import settings
from verification_engine.config.prompts import EXTRACTION_PROMPT_TEMPLATE

logger = logging.getLogger(__name__)

def _encode_image(path: str) -> str:
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode()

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

def extract_profile(all_images: list, ocr_text: str, profile: dict) -> dict:
    """
    all_images: flat list of image paths
    ocr_text:   combined OCR text from all pages
    profile:  generic profile info dict
    Returns:    structured extracted profile dict
    """
    if not settings.NVIDIA_API_KEY:
        logger.warning("NVIDIA_API_KEY not set. Using empty profile fallback.")
        return _empty_profile(profile)

    client = OpenAI(base_url=settings.NVIDIA_BASE_URL, api_key=settings.NVIDIA_API_KEY)

    prompt = EXTRACTION_PROMPT_TEMPLATE.format(
        declared_name=profile.get("name", "Unknown"),
        declared_profession=profile.get("profession", "Unknown"),
        declared_specialty=profile.get("specialty", "Unknown"),
        ocr_text=ocr_text[:8000]
    )

    content = [{"type": "text", "text": prompt}]

    # This endpoint currently allows one image per prompt on the configured server.
    for img_path in all_images[:1]:
        content.append({
            "type": "image_url",
            "image_url": {"url": f"data:image/png;base64,{_encode_image(img_path)}"}
        })

    logger.info("Calling vision model for profile extraction ...")
    try:
        response = client.chat.completions.create(
            model="meta/llama-3.2-90b-vision-instruct",
            messages=[{"role": "user", "content": content}],
            max_tokens=2048,
            temperature=0.1,
            timeout=60.0
        )
        raw = response.choices[0].message.content
        result = _parse_json_response(raw)

        if not result:
            logger.warning("Could not parse JSON from extractor. Using empty profile fallback.")
            return _empty_profile(profile)

        return result

    except Exception as e:
        logger.error(f"Extractor ERROR: {e}")
        return _empty_profile(profile)

def _empty_profile(profile: dict) -> dict:
    """Fallback profile when extraction fails."""
    return {
        "full_name": profile.get("name"),
        "declared_name_match": None,
        "specialty": profile.get("specialty"),
        "specialty_match": None,
        "license_number": None,
        "license_issuer": None,
        "license_expiry": None,
        "license_expired": None,
        "institution": None,
        "graduation_year": None,
        "jobs": [],
        "document_types": [],
        "document_flags": [],
        "anomalies": ["extraction_failed"],
        "ocr_confidence": 0.0
    }
