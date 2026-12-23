import time
# pyre-ignore[21]
from app.orchestrator import route_request

# ─────────────────────────────────────────────
# Rate-limit safe delay (Gemini free tier: 5 rpm)
# ─────────────────────────────────────────────
DELAY_SECONDS = 12   # wait 12 s between calls → max 5 calls/min

messages = [
    "I have a pounding headache and sensitivity to light.",
    "I feel very anxious and can't sleep at night.",
    "What are the side effects of ibuprofen?",
    "I've been feeling really low and hopeless lately.",
    "Can stress cause chest pain?",
]

def run_tests():
    for i, message in enumerate(messages, start=1):
        print(f"\n{'─' * 60}")
        print(f"[{i}/{len(messages)}] Sending: {message}")

        try:
            response, agent = route_request(message)
            print(f"  Agent    : {agent}")
            print(f"  Response : {response[:200]}...")
        except Exception as e:
            print(f"  [ERROR]  : {e}")

        # Wait after every call EXCEPT the last one
        if i < len(messages):
            print(f"\n  ⏳ Waiting {DELAY_SECONDS}s to respect API rate limit...")
            time.sleep(DELAY_SECONDS)

    print(f"\n{'─' * 60}")
    print("✅ All tests completed.")

if __name__ == "__main__":
    run_tests()
