
from chatbot.rag.generator import ask_llm
from chatbot.rag.prompt_builder import build_legal_prompt
from chatbot.rag.vision_audio_utils import transcribe_audio, extract_text_from_image

class Colors:
    CYAN = '\033[96m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    RESET = '\033[0m'
    BOLD = '\033[1m'

# Global variable for retriever, but initialized lazily to prevent blocking Django startup
retriever = None
_retriever_init_failed = False
_retriever_init_error = None

def get_retriever():
    global retriever, _retriever_init_failed, _retriever_init_error
    
    if retriever is not None:
        return retriever
        
    if _retriever_init_failed:
        print(f"{Colors.RED}[RAG] Warning: Skipping LegalRetriever init due to previous error: {_retriever_init_error}{Colors.RESET}")
        return None
        
    print(f"{Colors.YELLOW}[RAG] Attempting to initialize LegalRetriever...{Colors.RESET}")
    try:
        import requests
        from chatbot.rag.config import OLLAMA_BASE_URL
        
        # Ping Ollama
        base_url = OLLAMA_BASE_URL.replace("/v1", "")
        print(f"{Colors.YELLOW}[RAG] Pinging Ollama at {base_url}...{Colors.RESET}")
        try:
            response = requests.get(base_url, timeout=3)
            if response.status_code != 200:
                raise Exception(f"Ollama responded with status code {response.status_code}")
        except requests.RequestException as e:
            raise Exception(f"Ollama is not running or unreachable at {base_url}. Error: {e}")
            
        print(f"{Colors.CYAN}[RAG] Initializing Embeddings...{Colors.RESET}")
        from chatbot.rag.embeddings import get_embeddings
        get_embeddings() # Explicitly initialize embeddings
        
        from chatbot.rag.retriever import LegalRetriever
        print(f"{Colors.CYAN}[RAG] LegalRetriever imported. Instantiating...{Colors.RESET}")
        retriever = LegalRetriever()
        print(f"{Colors.GREEN}[RAG] LegalRetriever instantiated successfully.{Colors.RESET}")
    except Exception as e:
        import traceback
        _retriever_init_failed = True
        _retriever_init_error = str(e)
        print(f"{Colors.RED}[RAG] CRITICAL ERROR: Failed to initialize LegalRetriever: {e}{Colors.RESET}")
        print(f"{Colors.RED}{traceback.format_exc()}{Colors.RESET}")
    
    return retriever

def run_legal_rag_pipeline(text: str = None, audio_path: str = None, image_path: str = None, conversation_history: list = None) -> dict:
    """
    Main entry point for the Legal RAG.
    Can accept text, an audio file (Whisper), or an image (OCR).
    """
    print(f"\n{Colors.CYAN}{Colors.BOLD}>>> STARTING LEGAL RAG PIPELINE{Colors.RESET}")
    
    query = ""
    
    # 1. Process inputs
    if audio_path:
        print(f"  {Colors.YELLOW}[AUDIO] Processing Audio Input...{Colors.RESET}")
        audio_text = transcribe_audio(audio_path)
        if audio_text:
            query += f"{audio_text}\n"
            
    if image_path:
        print(f"  {Colors.YELLOW}[IMAGE] Processing Image Input...{Colors.RESET}")
        image_text = extract_text_from_image(image_path)
        if image_text:
            query += f"[Image Text Context]: {image_text}\n"
            
    if text:
        query += f"{text}\n"
        
    query = query.strip()
    
    if not query:
        return {"answer": "No input provided or failed to extract text from audio/image.", "sources": []}
        
    print(f"  {Colors.GREEN}[?] FINAL QUERY:{Colors.RESET} {query}")

    # 2. Retrieval
    active_retriever = get_retriever()
    if not active_retriever:
        return {"answer": "System Error: Vector database not loaded. Please run ingest.py first.", "sources": []}
        
    print(f"\n{Colors.CYAN}[STEP 1: RETRIEVAL]{Colors.RESET} Searching legal database...")
    results = active_retriever.search(query, top_k=5)
    
    if not results:
        return {"answer": "Je suis désolé, mais je n'ai trouvé aucun article de loi correspondant à votre question dans ma base de données.", "sources": []}
        
    print(f"  {Colors.GREEN}[OK] Found {len(results)} relevant legal chunks.{Colors.RESET}")
    sources = [doc.metadata.get("citation", "Source Inconnue") for doc in results]
    sources = list(set(sources)) # Deduplicate
    
    # 3. Prompt Construction
    print(f"\n{Colors.CYAN}[STEP 2: PROMPT CONSTRUCTION]{Colors.RESET}")
    prompt = build_legal_prompt(query, results, conversation_history)
    
    # 4. Generation
    print(f"\n{Colors.CYAN}[STEP 3: GENERATION]{Colors.RESET} Asking LLM...")
    answer = ask_llm(prompt)
    
    print(f"\n{Colors.GREEN}[DONE] SUCCESS! Returning legal answer.{Colors.RESET}\n")
    return {
        "answer": answer,
        "sources": sources
    }
