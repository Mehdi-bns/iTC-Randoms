"""
tts.py — Gapless streaming TTS with Kokoro-ONNX
"""
import os
import re
import queue
import threading
import asyncio
from verification_engine.config import settings

VOICE       = "af_heart"   # American female — warm, professional
SAMPLE_RATE = 24000        # Kokoro output rate

_kokoro = None
_lock   = threading.Lock()
np = None
sd = None
Kokoro = None

def _init_kokoro():
    global _kokoro, np, sd, Kokoro
    if _kokoro is None:
        with _lock:
            if _kokoro is None:
                try:
                    import numpy as _np
                    import sounddevice as _sd
                    from kokoro_onnx import Kokoro as _Kokoro
                    np = _np
                    sd = _sd
                    Kokoro = _Kokoro
                except ImportError as e:
                    raise RuntimeError(f"Missing TTS dependency: {e}")
                    
                if not os.path.exists(settings.TTS_ONNX_MODEL_PATH) or not os.path.exists(settings.TTS_VOICES_PATH):
                    print(f"[tts] WARNING: Kokoro models not found at {settings.TTS_ONNX_MODEL_PATH}. TTS will be disabled.")
                    return
                print(f"[tts] Loading Kokoro model from {settings.TTS_ONNX_MODEL_PATH}...")
                _kokoro = Kokoro(settings.TTS_ONNX_MODEL_PATH, settings.TTS_VOICES_PATH)
                print("[tts] Model loaded.")

def preload():
    _init_kokoro()

def _split_sentences(text: str) -> list[str]:
    raw = re.split(r'(?<=[.!?;])\s+|(?<=,)\s+(?=\w{4})', text.strip())
    result = []
    for part in raw:
        part = part.strip()
        if part:
            result.append(part)
    return result if result else [text]

_SENTINEL = object()

def _producer(sentences: list[str], voice: str, audio_q: "queue.Queue"):
    for sentence in sentences:
        if not sentence.strip():
            continue
        if not _kokoro:
            continue
        try:
            samples, sr = _kokoro.create(sentence, voice=voice, speed=1.10, lang="en-us")
            samples = np.asarray(samples, dtype=np.float32)
            if samples.ndim > 1:
                samples = samples.squeeze()
            audio_q.put((samples, sr))
        except Exception as e:
            print(f"[tts] Synthesis error on '{sentence[:40]}...': {e}")
    audio_q.put(_SENTINEL)

def _speak_pipeline(text: str, voice: str):
    if not _kokoro:
        print(f"[TTS fallback]: {text}")
        return

    sentences = _split_sentences(text)
    audio_q: queue.Queue = queue.Queue(maxsize=3)

    producer_thread = threading.Thread(
        target=_producer, args=(sentences, voice, audio_q), daemon=True
    )
    producer_thread.start()

    first = audio_q.get()
    if first is _SENTINEL:
        producer_thread.join()
        return

    first_samples, sample_rate = first

    with sd.OutputStream(samplerate=sample_rate, channels=1, dtype="float32") as stream:
        stream.write(first_samples)
        while True:
            item = audio_q.get()
            if item is _SENTINEL:
                break
            samples, _ = item
            stream.write(samples)

    producer_thread.join()

async def speak(text: str, voice: str = VOICE) -> None:
    _init_kokoro()
    loop = asyncio.get_running_loop()
    await loop.run_in_executor(None, _speak_pipeline, text, voice)

async def speak_with_callback(text: str, on_done, voice: str = VOICE) -> None:
    await speak(text, voice)
    on_done()
