import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

# --- API Keys ---
NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY")
NVIDIA_BASE_URL = os.getenv("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1")
NVIDIA_OCR_MODEL = os.getenv("NVIDIA_OCR_MODEL", "nvidia/nemotron-parse")

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_BASE_URL = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")

# --- Model Paths (External) ---
MODELS_DIR = Path(os.getenv("VERIFICATION_MODELS_DIR", BASE_DIR / "models"))
TTS_ONNX_MODEL_PATH = os.getenv("TTS_ONNX_MODEL_PATH", str(MODELS_DIR / "tts_kokoro" / "kokoro-v1.0.onnx"))
TTS_VOICES_PATH = os.getenv("TTS_VOICES_PATH", str(MODELS_DIR / "tts_kokoro" / "voices-v1.0.bin"))

# --- Runtime Directory ---
RUNTIME_DIR = Path(os.getenv("VERIFICATION_RUNTIME_DIR", BASE_DIR / "runtime"))

# --- Thresholds ---
SCORE_THRESHOLD_PASS = 80
SCORE_THRESHOLD_REVIEW = 50

# Create runtime dir if it doesn't exist
os.makedirs(RUNTIME_DIR, exist_ok=True)
