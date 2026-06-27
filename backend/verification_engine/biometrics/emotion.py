import json
import threading
import time
import os
import logging
from pathlib import Path
from verification_engine.config import settings

logger = logging.getLogger(__name__)

os.environ.setdefault("DEEPFACE_HOME", str(settings.RUNTIME_DIR / "deepface_home"))
os.environ.setdefault("TF_ENABLE_ONEDNN_OPTS", "0")
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

_DEEPFACE_AVAILABLE = None
_LAST_ERROR = None
cv2 = None
DeepFace = None


def _init_deepface():
    global _DEEPFACE_AVAILABLE, _LAST_ERROR, cv2, DeepFace
    if _DEEPFACE_AVAILABLE is None:
        try:
            import cv2 as _cv2
            from deepface import DeepFace as _DeepFace
            cv2 = _cv2
            DeepFace = _DeepFace
            _DEEPFACE_AVAILABLE = True
        except ImportError as e:
            _DEEPFACE_AVAILABLE = False
            _LAST_ERROR = str(e)
            raise RuntimeError(f"DeepFace or OpenCV not installed. Please install them to use emotion tracking: {e}")
    elif _DEEPFACE_AVAILABLE is False:
        # Already failed once this process — fail the same way again instead of re-importing
        raise RuntimeError(f"DeepFace or OpenCV not installed: {_LAST_ERROR}")


class EmotionStream:
    """
    Runs webcam capture + DeepFace emotion analysis on a background thread.

    NOTE: cv2.imshow()/cv2.waitKey() are not guaranteed to behave correctly when
    called off the main thread (especially on Windows). show_window=True is best
    effort for debugging; if the window doesn't paint, set show_window=False —
    emotion logging itself does not require the GUI window.
    """

    def __init__(self, show_window: bool = True):
        self.active_turn_id = None
        self.log = []
        self._running = False
        self._thread = None
        self._show_window = show_window
        self.available = False
        self.last_error = None
        self.camera_opened = False

    def start(self):
        try:
            _init_deepface()
        except RuntimeError as e:
            self.available = False
            self.last_error = str(e)
            logger.warning(f"DeepFace not available — skipping emotion stream: {e}")
            print(f"[emotion] WARNING: {e}")
            return

        self.available = True
        self._running = True
        self._thread = threading.Thread(target=self._loop, daemon=True)
        self._thread.start()

        # Give the thread a moment to attempt opening the camera, then report status
        time.sleep(0.5)
        if not self.camera_opened:
            print("[emotion] WARNING: camera did not report open within 0.5s — check webcam access/permissions")
        logger.info("Emotion stream started.")

    def stop(self):
        self._running = False
        if self._thread:
            self._thread.join(timeout=3)
        logger.info(f"Emotion stream stopped. Total log entries: {len(self.log)}")

    def _loop(self):
        cap = cv2.VideoCapture(0)
        if not cap.isOpened():
            self.camera_opened = False
            self.last_error = "Cannot open webcam (index 0)"
            logger.warning("Cannot open webcam. Emotion stream disabled.")
            print("[emotion] WARNING: Cannot open webcam (index 0). "
                  "Check that no other app is using it and that camera permissions are granted.")
            return

        self.camera_opened = True

        if self._show_window:
            try:
                cv2.namedWindow("Candidate Interview - Emotion Tracking", cv2.WINDOW_NORMAL)
            except Exception as e:
                logger.warning(f"Could not create display window (continuing without GUI): {e}")
                self._show_window = False

        frame_count = 0
        last_label = "Scanning..."
        last_conf = 0.0

        while self._running:
            ret, frame = cap.read()
            if not ret:
                time.sleep(0.1)
                continue

            frame_count += 1

            if self._show_window:
                try:
                    cv2.putText(frame, f"Emotion: {last_label} ({int(last_conf*100)}%)", (20, 50),
                                cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
                    if self.active_turn_id:
                        cv2.putText(frame, f"Turn ID: {self.active_turn_id}", (20, 90),
                                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 200, 0), 2)
                    cv2.imshow("Candidate Interview - Emotion Tracking", frame)
                    if cv2.waitKey(1) & 0xFF == ord('q'):
                        break
                except Exception as e:
                    logger.warning(f"Display failed (continuing headless): {e}")
                    self._show_window = False

            if frame_count % 15 == 0:
                try:
                    result = DeepFace.analyze(
                        frame,
                        actions=["emotion"],
                        enforce_detection=False,
                        silent=True
                    )
                    last_label = result[0]["dominant_emotion"]
                    last_conf = result[0]["emotion"][last_label] / 100.0

                    if self.active_turn_id:
                        self.log.append({
                            "turn_id": self.active_turn_id,
                            "emotion": last_label,
                            "confidence": round(last_conf, 3),
                            "timestamp_ms": int(time.time() * 1000)
                        })
                except Exception as e:
                    logger.debug(f"DeepFace analyze failed on frame {frame_count}: {e}")

        cap.release()
        if self._show_window:
            try:
                cv2.destroyAllWindows()
            except Exception:
                pass

    def get_summary(self) -> dict:
        if not self.log:
            return {}

        from collections import Counter
        turns = {}
        for entry in self.log:
            tid = entry["turn_id"]
            if tid not in turns:
                turns[tid] = []
            turns[tid].append(entry["emotion"])

        summary = {}
        for tid, emotions in turns.items():
            counts = Counter(emotions)
            dominant = counts.most_common(1)[0][0]
            stress_count = sum(counts.get(e, 0) for e in ["fear", "angry", "disgust"])
            total = len(emotions)
            summary[tid] = {
                "dominant_emotion": dominant,
                "stress_ratio": round(stress_count / total, 3) if total else 0.0,
                "sample_count": total
            }
        return summary


def summarize_expression_jsonl(path: str) -> dict:
    if not os.path.exists(path):
        return {}

    turns = {}
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            try:
                entry = json.loads(line)
            except json.JSONDecodeError:
                continue
            turn_id = entry.get("turn_id")
            emotion = entry.get("emotion")
            if not turn_id or not emotion:
                continue
            turns.setdefault(turn_id, []).append(emotion)

    from collections import Counter
    summary = {}
    for turn_id, emotions in turns.items():
        counts = Counter(emotions)
        dominant = counts.most_common(1)[0][0]
        stress_count = sum(counts.get(e, 0) for e in ["fear", "angry", "disgust"])
        total = len(emotions)
        summary[turn_id] = {
            "dominant_emotion": dominant,
            "stress_ratio": round(stress_count / total, 3) if total else 0.0,
            "sample_count": total,
        }
    return summary