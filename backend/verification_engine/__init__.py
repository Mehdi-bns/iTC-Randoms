def __getattr__(name):
    if name == "VerificationEngine":
        from verification_engine.core.engine import VerificationEngine
        return VerificationEngine
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")

def __dir__():
    return ["VerificationEngine"]

__all__ = ["VerificationEngine"]
