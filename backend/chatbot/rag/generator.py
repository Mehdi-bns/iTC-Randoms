from openai import OpenAI
from chatbot.rag.config import LLM_MODEL_NAME, OLLAMA_BASE_URL, OLLAMA_API_KEY

def ask_llm(prompt: str) -> str:
    """
    Sends the prompt to the local Ollama server.
    Returns the generated response.
    """
    try:
        # Initialize the client pointing to your local machine, NOT the internet
        client = OpenAI(
            base_url=OLLAMA_BASE_URL,
            api_key=OLLAMA_API_KEY
        )
        
        response = client.chat.completions.create(
            model=LLM_MODEL_NAME,
            messages=[
                {"role": "system", "content": "You are a helpful legal assistant specializing in Algerian law."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.2, # Keep it low for factual legal text
            top_p=0.95,
            max_tokens=1024
        )
        
        return response.choices[0].message.content.strip()
        
    except Exception as e:
        print(f"Local LLM Error: {e}")
        return f"IMPOSSIBLE: LLM backend error - Make sure Ollama is running! Details: {e}"
