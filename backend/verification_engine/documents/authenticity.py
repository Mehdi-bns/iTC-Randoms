import base64
import json
import logging
import os
import re
from openai import OpenAI
from verification_engine.config import settings
from verification_engine.config.prompts import VISUAL_CHECK_PROMPT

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

def visual_check_documents(image_paths: list[str], profile: dict) -> dict:
    """
    Sends each document image one-by-one to vision LLM.
    Checks for stamp, signature, and authenticity markers.
    Merges findings back into `profile['document_flags']` and `profile['anomalies']`.
    Returns a per-image results dict.
    """
    if not settings.NVIDIA_API_KEY:
        logger.warning("NVIDIA_API_KEY not set. Skipping visual check.")
        return {}

    client = OpenAI(base_url=settings.NVIDIA_BASE_URL, api_key=settings.NVIDIA_API_KEY)

    all_results = {}
    merged_flags     = list(profile.get("document_flags", []))
    merged_anomalies = list(profile.get("anomalies", []))

    for img_path in image_paths:
        img_name = os.path.basename(img_path)
        logger.info(f"Checking {img_name} for stamp/signature ...")

        content = [
            {"type": "text", "text": VISUAL_CHECK_PROMPT},
            {
                "type": "image_url",
                "image_url": {"url": f"data:image/png;base64,{_encode_image(img_path)}"}
            }
        ]

        try:
            response = client.chat.completions.create(
                model="meta/llama-3.2-90b-vision-instruct",
                messages=[{"role": "user", "content": content}],
                max_tokens=512,
                temperature=0.0,
                timeout=60.0
            )
            raw = response.choices[0].message.content
            result = _parse_json_response(raw)

            if not result:
                logger.error(f"Could not parse response for {img_name}")
                all_results[img_name] = {"parse_error": True}
                continue

            logger.info(f"{img_name} → stamp={result.get('stamp_present')} | signature={result.get('signature_present')} | authentic={result.get('document_looks_authentic')}")
            all_results[img_name] = result

            if result.get("stamp_present") and "stamp_present" not in merged_flags:
                merged_flags.append("stamp_present")
            if result.get("signature_present") and "signature_visible" not in merged_flags:
                merged_flags.append("signature_visible")
            if result.get("seal_present") and "seal_present" not in merged_flags:
                merged_flags.append("seal_present")

            if result.get("document_looks_authentic") is False:
                flag = f"visual_anomaly_{img_name}"
                if flag not in merged_anomalies:
                    merged_anomalies.append(flag)
            for va in (result.get("visual_anomalies") or []):
                if va and va not in merged_anomalies:
                    merged_anomalies.append(f"visual:{va}")

            if not result.get("stamp_present") and not result.get("seal_present"):
                flag = f"missing_stamp_{img_name}"
                if flag not in merged_anomalies:
                    merged_anomalies.append(flag)
            if not result.get("signature_present"):
                flag = f"missing_signature_{img_name}"
                if flag not in merged_anomalies:
                    merged_anomalies.append(flag)

        except Exception as e:
            logger.error(f"ERROR on {img_name}: {e}")
            all_results[img_name] = {"error": str(e)}

    profile["document_flags"] = merged_flags
    profile["anomalies"]      = merged_anomalies

    return all_results
