import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Paths
DATASET_PATH = os.path.join(
    BASE_DIR, "rag", "data", "scraping", "legal_scraper", "outputs", "rag_chunks.jsonl"
)
VECTOR_DB_PATH = os.path.join(BASE_DIR, "rag", "db", "vector_db")

# Models
EMBEDDING_MODEL_NAME = "BAAI/bge-base-en-v1.5" 
LLM_MODEL_NAME = "llama3.2:1b" 

# Local LLM Config (Ollama)
OLLAMA_BASE_URL = "http://localhost:11434/v1"
OLLAMA_API_KEY = "ollama" # The OpenAI library requires a string here, but Ollama ignores it

# NVIDIA OCR Config
NVIDIA_API_KEY = os.environ.get("NVIDIA_API_KEY", "")
NVIDIA_BASE_URL = os.environ.get("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1")
NVIDIA_OCR_MODEL = os.environ.get("NVIDIA_OCR_MODEL", "nvidia/nv-docqa-1")
