from langchain_huggingface import HuggingFaceEmbeddings
from chatbot.rag.config import EMBEDDING_MODEL_NAME

class Colors:
    GREEN = '\033[92m'
    RESET = '\033[0m'
    BOLD = '\033[1m'

def get_embeddings():
    print(f"{Colors.GREEN}{Colors.BOLD}Loading embedding model: {EMBEDDING_MODEL_NAME}...{Colors.RESET}")
    return HuggingFaceEmbeddings(
        model_name=EMBEDDING_MODEL_NAME,
        encode_kwargs={"normalize_embeddings": True}
    )
