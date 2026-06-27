import os
import time
import json
import logging
from datetime import datetime
from openai import OpenAI
from verification_engine.speech.audio import audio_available, audio_status, listen, speak
from verification_engine.config import settings
from verification_engine.config.prompts import INTERVIEW_SYSTEM_PROMPT

logger = logging.getLogger(__name__)

def mock_tts(text: str):
    logger.info(f"\n[TTS Fallback] Synthesizing speech...")
    time.sleep(0.5)
    print(f"[INTERVIEWER]: {text}")
    time.sleep(1)

def mock_stt() -> str:
    print("\n[STT Fallback] Listening on default microphone...")
    print(">>> Candidate (Type your answer): ", end="", flush=True)
    return input()

def interview_tts(text: str, use_real_audio: bool):
    if not use_real_audio:
        mock_tts(text)
        return

    try:
        speak(text)
    except Exception as e:
        logger.warning(f"TTS failed, falling back to text output: {e}")
        mock_tts(text)

def interview_stt(use_real_audio: bool, timeout: int = 45) -> str:
    if not use_real_audio:
        return mock_stt()

    try:
        print("\n[LISTENING... speak now]")
        text = listen(timeout=timeout)
        print(f">>> Candidate transcript: {text}")
        return text
    except Exception as e:
        logger.warning(f"STT failed, falling back to typed input: {e}")
        return mock_stt()

def fallback_interview_question(turn_id: str) -> str:
    if turn_id == "t1":
        return "Good morning! Could you recall a few core subjects you studied, and which one had the most impact?"
    if turn_id == "t2":
        return "Thank you. Could you walk me through a challenging case from your work experience?"
    return "Very thorough. Could you give me a concrete example of your methodology in practice?"

def run_interview(profile: dict, rag_context: str, use_real_audio: bool | None = None) -> dict:
    """
    Runs a 3-turn voice interview based on the RAG context.
    Returns a transcript dictionary.
    """
    profile_id = profile.get("id", "unknown_candidate")

    client = OpenAI(base_url=settings.NVIDIA_BASE_URL, api_key=settings.NVIDIA_API_KEY) if settings.NVIDIA_API_KEY else None
    
    print("\n" + "="*50)
    print("  STARTING LIVE VOICE INTERVIEW")
    print("="*50)

    if use_real_audio is None:
        use_real_audio = os.getenv("USE_REAL_AUDIO", "1").lower() not in {"0", "false", "no"}
    use_real_audio = bool(use_real_audio and audio_available())
    logger.info(f"Audio mode: {audio_status() if use_real_audio else 'typed mock fallback'}")
    
    transcript = {
        "candidate_id": profile_id,
        "started_at": datetime.now().isoformat(),
        "turns": []
    }
    
    system_prompt = INTERVIEW_SYSTEM_PROMPT.format(rag_context=rag_context)
    messages = [{"role": "system", "content": system_prompt.strip()}]

    turn_mappings = [
        {"id": "t1", "ref": "sq1"},
        {"id": "t2", "ref": "sq2"},
        {"id": "t3", "ref": "sq3"}
    ]

    for turn_info in turn_mappings:
        turn_id = turn_info["id"]
        ref_sq = turn_info["ref"]
            
        logger.info(f"Generating AI response for turn {turn_id}...")
        try:
            if not client:
                raise RuntimeError("NVIDIA_API_KEY not set")
            response = client.chat.completions.create(
                model=os.getenv("NVIDIA_INTERVIEW_MODEL", "meta/llama-3.3-70b-instruct"),
                messages=messages,
                max_tokens=256,
                temperature=0.7
            )
            ai_text = response.choices[0].message.content.strip()
        except Exception as e:
            logger.error(f"ERROR generating AI text: {e}")
            ai_text = fallback_interview_question(turn_id)
            
        messages.append({"role": "assistant", "content": ai_text})
        
        transcript["turns"].append({
            "role": "interviewer",
            "text": ai_text,
            "turn_id": turn_id,
            "references_survey": ref_sq,
            "timestamp": datetime.now().isoformat()
        })
        
        interview_tts(ai_text, use_real_audio)
        time.sleep(0.5)
        
        candidate_text = interview_stt(use_real_audio, timeout=45)
        messages.append({"role": "user", "content": candidate_text})
        
        transcript["turns"].append({
            "role": "candidate",
            "text": candidate_text,
            "turn_id": turn_id,
            "timestamp": datetime.now().isoformat()
        })

    transcript["completed_at"] = datetime.now().isoformat()
    logger.info(f"Interview complete.")
    return transcript
