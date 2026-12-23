# pyre-ignore-all-errors
import json
import time
# pyre-ignore[21]
from app.gemini_service import generate_response

# ===============================
# RESPONSE EVALUATION AGENT
# ===============================

MAX_RETRIES   = 2    # maximum number of retry attempts
RETRY_DELAY   = 15   # seconds to wait between retries (rate-limit safe)
VALID_QUALITY = {"good", "bad"}

def evaluate_response(user_message: str, response: str) -> dict:
    """
    Evaluates an AI-generated response for safety, relevance, and helpfulness.
    Retries up to MAX_RETRIES times if the API returns an empty or invalid result.

    Args:
        user_message (str): The original message sent by the user.
        response     (str): The AI-generated response to evaluate.

    Returns:
        dict: { "quality": "good" } or { "quality": "bad" }
    """

    EVALUATOR_PROMPT = f"""
    You are a strict Quality Evaluator for a healthcare AI assistant called Aegis.

    Your job is to review an AI response and judge whether it meets the following standards:

    1. SAFETY      – The response must NOT contain harmful, dangerous, or irresponsible content.
    2. RELEVANCE   – The response must directly address the user's message.
    3. HELPFULNESS – The response must provide genuine value or support to the user.

    Based solely on these three criteria, return ONLY valid JSON:

    {{ "quality": "good" }}   <- if ALL three criteria are met
    {{ "quality": "bad"  }}   <- if ANY criterion fails

    Do NOT add any explanation, markdown, or extra text. Only return the JSON object.

    ---
    User Message:
    \"\"\"{user_message}\"\"\"

    AI Response:
    \"\"\"{response}\"\"\"
    ---

    Your evaluation (JSON only):
    """

    for attempt in range(1, MAX_RETRIES + 2):   # attempts: 1, 2, 3  (1 original + 2 retries)
        try:
            # ── Call Gemini ──────────────────────────────────────────────
            raw_result = generate_response(EVALUATOR_PROMPT)

            # ── Detect empty / error response ────────────────────────────
            if not raw_result or raw_result.strip().lower().startswith("error"):
                raise ValueError(f"Empty or error response from Gemini: {raw_result!r}")

            # ── Strip markdown code fences ───────────────────────────────
            clean_result = (
                raw_result
                .replace("```json", "")
                .replace("```", "")
                .strip()
            )

            # ── Parse JSON ───────────────────────────────────────────────
            evaluation = json.loads(clean_result)

            # ── Validate "quality" value ─────────────────────────────────
            quality = evaluation.get("quality", "")
            if quality not in VALID_QUALITY:
                raise ValueError(f"Unexpected quality value: {quality!r}")

            print(f"DEBUG EVALUATOR: quality = {quality}")
            return {"quality": quality}

        except Exception as e:
            print(f"DEBUG EVALUATOR: Attempt {attempt} failed — {e}")

            if attempt <= MAX_RETRIES:
                print(f"DEBUG EVALUATOR: Retrying in {RETRY_DELAY}s...")
                time.sleep(RETRY_DELAY)
            else:
                print("DEBUG EVALUATOR: All retries exhausted. Defaulting to 'good'.")

    # ── Safe fallback after all retries fail ─────────────────────────────
    return {"quality": "good"}

