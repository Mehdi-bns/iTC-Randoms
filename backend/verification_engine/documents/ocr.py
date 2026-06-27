import base64
import json
import logging
import re
from openai import OpenAI
from verification_engine.config import settings

logger = logging.getLogger(__name__)


def _extract_parse_text(message) -> str:
    if getattr(message, "content", None):
        return message.content

    parts = []
    for tool_call in getattr(message, "tool_calls", []) or []:
        function = getattr(tool_call, "function", None)
        arguments = getattr(function, "arguments", None)
        if not arguments:
            continue
        try:
            parsed = json.loads(arguments)
        except json.JSONDecodeError:
            parts.append(arguments)
            continue
        for page in parsed:
            if isinstance(page, list):
                for block in page:
                    if isinstance(block, dict) and block.get("text"):
                        parts.append(block["text"].replace("<br>", "\n"))
            elif isinstance(page, dict) and page.get("text"):
                parts.append(page["text"].replace("<br>", "\n"))
    return "\n".join(parts)


def _clean_table_markup(text: str) -> str:
    """
    The OCR/document-parser model frequently wraps text in LaTeX tabular
    environments or Markdown tables even for non-tabular documents (e.g.
    certificates with a decorative bordered layout). This flattens that
    markup back into plain linear text so downstream keyword/legal-ref
    matching isn't broken by '&', '\\\\', 'multicolumn', etc.

    Original cell content is preserved — only structural markup is stripped.
    """
    if not text:
        return text

    cleaned = text

    # Strip \begin{tabular}{...} / \end{tabular} wrappers (keep inner content)
    cleaned = re.sub(r"\\begin\{tabular\}\{[^}]*\}", "\n", cleaned)
    cleaned = re.sub(r"\\end\{tabular\}", "\n", cleaned)

    # \multicolumn{N}{c}{text} -> text
    cleaned = re.sub(r"\\multicolumn\{\d+\}\{[^}]*\}\{([^}]*)\}", r"\1", cleaned)

    # \multirow{N}{*}{text} -> text
    cleaned = re.sub(r"\\multirow\{\d+\}\{[^}]*\}\{([^}]*)\}", r"\1", cleaned)

    # Row separators '\\' (LaTeX line break) -> newline
    cleaned = cleaned.replace("\\\\", "\n")

    # Column separators '&' -> space (so words on either side don't fuse)
    cleaned = cleaned.replace("&", " ")

    # Markdown bold/italic markers that don't affect meaning but pollute matching
    cleaned = re.sub(r"\*\*([^*]*)\*\*", r"\1", cleaned)
    cleaned = re.sub(r"(?<!\w)\*([^*]+)\*(?!\w)", r"\1", cleaned)

    # Markdown table pipes '|' and separator rows '---' / ':---:'
    cleaned = re.sub(r"^\s*\|?[-:\s|]+\|?\s*$", "", cleaned, flags=re.MULTILINE)
    cleaned = cleaned.replace("|", " ")

    # \hline and similar LaTeX table rules
    cleaned = re.sub(r"\\hline", "", cleaned)

    # Collapse runs of whitespace left behind, but keep line breaks meaningful
    cleaned = re.sub(r"[ \t]+", " ", cleaned)
    cleaned = re.sub(r"\n\s*\n+", "\n", cleaned)
    cleaned = "\n".join(line.strip() for line in cleaned.split("\n") if line.strip())

    return cleaned


def run_ocr(image_paths: list[str]) -> str:
    """
    Sends each page image to NVIDIA document parse OCR and returns combined,
    cleaned (non-tabular) text.

    NOTE: settings.NVIDIA_OCR_MODEL is a dedicated document-parsing model and
    does NOT accept a text/instruction content block alongside the image —
    it will return HTTP 400 ("Content cannot be a plain string") if one is
    included. Only an image_url block is sent. Table/LaTeX-style formatting
    in its output is handled afterwards by _clean_table_markup().
    """
    if not settings.NVIDIA_API_KEY:
        logger.warning("NVIDIA_API_KEY not set. Skipping OCR.")
        return ""

    client = OpenAI(
        base_url=settings.NVIDIA_BASE_URL,
        api_key=settings.NVIDIA_API_KEY
    )

    all_text = []

    for img_path in image_paths:
        logger.info(f"Processing OCR for {img_path} ...")

        try:
            with open(img_path, "rb") as f:
                b64 = base64.b64encode(f.read()).decode()

            response = client.chat.completions.create(
                model=settings.NVIDIA_OCR_MODEL,
                messages=[{
                    "role": "user",
                    "content": [
                        {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{b64}"}}
                    ]
                }],
                max_tokens=4096
            )

            raw_text = _extract_parse_text(response.choices[0].message)
            page_text = _clean_table_markup(raw_text)
            all_text.append(page_text)

        except Exception as e:
            logger.error(f"ERROR processing {img_path}: {e}")
            print(f"[ocr] ERROR processing {img_path}: {e}")

    return "\n\n--- PAGE BREAK ---\n\n".join(all_text)