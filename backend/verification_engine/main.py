import argparse
import json
import logging
from verification_engine.core.engine import VerificationEngine

def main():
    parser = argparse.ArgumentParser(description="Run the AI verification pipeline.")
    parser.add_argument("--profile-json", type=str, required=True, help="Path to profile JSON file")
    args = parser.parse_args()

    with open(args.profile_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    profile = {
        "id": data.get("id"),
        "name": data.get("name"),
        "profession": data.get("profession"),
        "specialty": data.get("specialty"),
        "metadata": data.get("metadata", {})
    }

    documents = data.get("documents", [])
    survey_answers = data.get("survey_answers", None)

    engine = VerificationEngine(log_level=logging.DEBUG)
    
    report = engine.verify(
        profile=profile,
        documents=documents,
        survey_answers=survey_answers
    )

    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    main()
