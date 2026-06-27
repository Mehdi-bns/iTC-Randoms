import json
import os
import pytest
from verification_engine.core.engine import VerificationEngine

@pytest.fixture
def dummy_profile():
    return {
        "id": "test_1",
        "name": "Jane Doe",
        "profession": "Software Engineer",
        "specialty": "AI"
    }

def test_engine_initialization():
    engine = VerificationEngine()
    assert engine is not None

def test_verify_missing_file(dummy_profile):
    engine = VerificationEngine()
    with pytest.raises(Exception):
        engine.verify(profile=dummy_profile, documents=["invalid/path/to/doc.pdf"])
