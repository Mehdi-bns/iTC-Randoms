import asyncio
import importlib
import logging
import os

from verification_engine.config import settings

logger = logging.getLogger(__name__)

_AVAILABILITY_CACHE: bool | None = None
_STATUS_CACHE: str | None = None


def _check_audio_stack() -> tuple[bool, str]:
    """
    Actually probe whether the real audio stack can be used:
      1. Required packages are importable.
      2. Kokoro's model files exist at the SAME paths tts.py actually uses
         (settings.TTS_ONNX_MODEL_PATH / settings.TTS_VOICES_PATH) — checking
         any other path is how the previous mismatch happened.
      3. sounddevice can enumerate at least one device.

    Returns (available, status_message).
    """
    missing = []

    for module_name in ("kokoro_onnx", "faster_whisper", "sounddevice"):
        try:
            importlib.import_module(module_name)
        except ImportError as e:
            missing.append(f"{module_name} ({e})")

    if missing:
        return False, f"real audio unavailable: missing modules — {', '.join(missing)}"

    model_path = getattr(settings, "TTS_ONNX_MODEL_PATH", None)
    voices_path = getattr(settings, "TTS_VOICES_PATH", None)

    if not model_path or not voices_path:
        return False, "real audio unavailable: settings.TTS_ONNX_MODEL_PATH / TTS_VOICES_PATH not configured"

    missing_files = [p for p in (model_path, voices_path) if not os.path.isfile(p)]
    if missing_files:
        return False, f"real audio unavailable: missing model file(s) — {', '.join(missing_files)}"

    try:
        import sounddevice as sd
        devices = sd.query_devices()
        if len(devices) == 0:
            return False, "real audio unavailable: no audio devices found"
    except Exception as e:
        return False, f"real audio unavailable: sounddevice device query failed — {e}"

    return True, "audio modules loaded and verified"


def audio_available() -> bool:
    global _AVAILABILITY_CACHE, _STATUS_CACHE
    if _AVAILABILITY_CACHE is None:
        _AVAILABILITY_CACHE, _STATUS_CACHE = _check_audio_stack()
        if not _AVAILABILITY_CACHE:
            logger.warning(_STATUS_CACHE)
    return _AVAILABILITY_CACHE


def audio_status() -> str:
    global _STATUS_CACHE
    if _STATUS_CACHE is None:
        audio_available()  # populates both caches
    return _STATUS_CACHE


def reset_audio_cache() -> None:
    """Useful for tests — forces re-probing instead of using cached result."""
    global _AVAILABILITY_CACHE, _STATUS_CACHE
    _AVAILABILITY_CACHE = None
    _STATUS_CACHE = None


def preload_audio() -> None:
    if not audio_available():
        logger.warning(f"Skipping preload — {audio_status()}")
        return
    from verification_engine.speech import stt
    from verification_engine.speech import tts
    stt.preload()
    tts.preload()


async def speak_async(text: str, voice: str | None = None) -> None:
    from verification_engine.speech import tts
    kwargs = {}
    if voice:
        kwargs["voice"] = voice
    await tts.speak(text, **kwargs)


async def listen_async(timeout: int = 45) -> str:
    from verification_engine.speech import stt
    return await stt.listen_once(timeout=timeout)


def speak(text: str, voice: str | None = None) -> None:
    asyncio.run(speak_async(text, voice=voice))


def listen(timeout: int = 45) -> str:
    return asyncio.run(listen_async(timeout=timeout))