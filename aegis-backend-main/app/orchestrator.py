# pyre-ignore[21]
from app.gemini_service import generate_response
# pyre-ignore[21]
from app.wellness_agent import get_wellness_response
# pyre-ignore[21]
from app.medical_agent import get_medical_response
# pyre-ignore[21]
from app.evaluator_agent import evaluate_response        # ✅ Evaluation layer
# pyre-ignore[21]
from app.risk_engine import calculate_risk               # ✅ NEW: Risk Engine
# pyre-ignore[21]
from app.supabase_client import supabase
import json
import logging

logger = logging.getLogger(__name__)

# Safe fallback shown when a response fails quality evaluation
SAFE_FALLBACK = (
    "I want to make sure I give you the most helpful and accurate support. "
    "Could you tell me a little more about what you're experiencing? "
    "I'm here to help."
)

# Returned immediately when the Risk Engine detects a HIGH / crisis-level message.
# Does NOT call any LLM – ensures instant, deterministic safety response.
EMERGENCY_RESPONSE = (
    "I can hear that you're going through something very painful right now, "
    "and I want you to know that your life has value.\n\n"
    "Please reach out to a crisis helpline immediately:\n"
    "- iCall (India): 9152987821\n"
    "- Vandrevala Foundation: 1860-2662-345 (24/7)\n"
    "- International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/\n\n"
    "You are not alone. Trained counsellors are available right now to listen and support you. "
    "If you are in immediate danger, please call emergency services (112 in India / 911 in the US)."
)

# Prepended to medium-risk responses so the user receives a safety reminder
# without replacing the full Medical Agent answer.
CAUTION_PREFIX = (
    "⚠️ **Important**: The symptoms you've described may require prompt medical attention. "
    "If your condition is severe or worsening, please seek immediate medical care or call emergency services.\n\n"
)

# ===============================
# EMOTIONAL MEMORY STATE
# ===============================
user_emotional_state = {
    "current_emotion": "Neutral",
    "intensity": "Low",
    "context": "None"
}

# ===============================
# PLANNER AGENT
# ===============================
def planner_agent(message: str) -> dict:
    try:
        PLANNER_PROMPT = f"""
        You are the intelligent routing planner for a healthcare AI platform.

        You must decide:
        1. Which agent should handle the message.
        2. Whether escalation is required.

        Available agents:
        - wellness
        - medical
        - crisis

        Escalation rule:
        - If suicidal intent, self-harm, immediate danger → escalate = true
        - Otherwise → escalate = false

        Return ONLY valid JSON:

        {{
            "agent": "wellness",
            "escalate": false
        }}

        User message:
        \"\"\"{message}\"\"\"
        """

        response = generate_response(PLANNER_PROMPT)

        clean = response.replace("```json", "").replace("```", "").strip()
        return json.loads(clean)

    except Exception as e:
        print(f"DEBUG: Planner failed {e}")
        return {
            "agent": "wellness",
            "escalate": False
        }

# ===============================
# EMOTION ANALYZER (Silent Agent)
# ===============================
def analyze_emotion(message: str):
    try:
        EMOTION_PROMPT = """
        Analyze the EMOTIONAL CONTENT of the user's message.
        Return ONLY JSON with keys:
        'emotion', 'intensity', 'context'.
        """

        prompt = f"{EMOTION_PROMPT}\n\nMessage: {message}\nJSON:"
        response = generate_response(prompt)

        clean = response.replace("```json", "").replace("```", "").strip()
        data = json.loads(clean)

        user_emotional_state["current_emotion"] = data.get("emotion", "Neutral")
        user_emotional_state["intensity"] = data.get("intensity", "Low")
        user_emotional_state["context"] = data.get("context", "None")

        print("DEBUG MEMORY:", user_emotional_state)

    except Exception as e:
        print(f"DEBUG: Memory update failed {e}")

# ===============================
# MAIN ROUTER
# ===============================
def route_request(message: str, history: list = [], conversation_id=None) -> tuple[str, str, dict]:

    try:
        # 1️⃣ Create conversation if not exists
        if not conversation_id:
            convo = supabase.table("conversations").insert({
                "user_id": "test_user",
                "status": "active"
            }).execute()

            conversation_id = convo.data[0]["id"]

        # 2️⃣ Save user message
        user_msg = supabase.table("messages").insert({
            "conversation_id": conversation_id,
            "role": "user",
            "content": message
        }).execute()

        message_id = user_msg.data[0]["id"]

        # 3️⃣ ── RISK ENGINE ─────────────────────────────────────────────────
        risk = calculate_risk(message)
        risk_level = risk["risk_level"]
        risk_category = risk["category"]
        logger.info("RISK ENGINE result: level=%s | category=%s", risk_level, risk_category)
        print(f"DEBUG RISK: level={risk_level} | category={risk_category}")

        # HIGH risk → return emergency response immediately; skip all LLM agents
        if risk_level == "high":
            logger.warning("RISK ENGINE: HIGH risk – activating emergency response.")

            # Persist the risk event
            try:
                supabase.table("risk_events").insert({
                    "conversation_id": conversation_id,
                    "message_id": message_id,
                    "detected_risk": risk_category,
                    "severity": "high",
                    "emergency_protocol_activated": True
                }).execute()
            except Exception as db_err:
                logger.error("RISK ENGINE: Failed to save risk_event: %s", db_err)

            # Save emergency response to messages table
            supabase.table("messages").insert({
                "conversation_id": conversation_id,
                "role": "assistant",
                "content": EMERGENCY_RESPONSE
            }).execute()

            return EMERGENCY_RESPONSE, "crisis", risk

        # ── End of HIGH-risk fast path ──────────────────────────────────────

        # 4️⃣ Update Emotional Memory
        analyze_emotion(message)

        # 5️⃣ Run Planner
        planner_output = planner_agent(message)
        print("DEBUG PLANNER:", planner_output)

        # MEDIUM risk → override planner and force Medical Agent
        if risk_level == "medium":
            logger.info("RISK ENGINE: MEDIUM risk – overriding agent to 'medical'.")
            planner_output["agent"] = "medical"

        agent = planner_output.get("agent", "wellness")
        escalate = planner_output.get("escalate", False)

        # ── MEDIUM caution: add safety warning to the message seen by agents
        display_message = message
        if risk_level == "medium":
            display_message = CAUTION_PREFIX + message

        # 6️⃣ Save planner decision
        supabase.table("agent_decisions").insert({
            "conversation_id": conversation_id,
            "message_id": message_id,
            "selected_agent": agent,
            "confidence": 0.95,
            "override_triggered": escalate or (risk_level == "medium")
        }).execute()

        # 7️⃣ Crisis (planner-routed; Risk Engine HIGH path already handled above)
        if agent == "crisis":
            CRISIS_PROMPT = f"""
            You are Aegis, a Crisis Support AI.

            USER CONTEXT:
            - Emotional State: {user_emotional_state['current_emotion']}
            - Intensity: {user_emotional_state['intensity']}
            - Trigger: {user_emotional_state['context']}

            Provide empathy and encourage professional help.
            """

            prompt = f"{CRISIS_PROMPT}\n\nUser Message: {display_message}\nResponse:"
            response = generate_response(prompt)

            # Save risk event
            supabase.table("risk_events").insert({
                "conversation_id": conversation_id,
                "message_id": message_id,
                "detected_risk": risk_category,
                "severity": risk_level,
                "emergency_protocol_activated": escalate
            }).execute()

            if escalate:
                response += "\n\nIf you are in immediate danger, contact emergency services."

            # ✅ Evaluate crisis response quality
            evaluation = evaluate_response(message, response)
            if evaluation.get("quality") == "bad":
                print("DEBUG: Crisis response flagged as bad. Replacing with safe fallback.")
                response = SAFE_FALLBACK

        # 8️⃣ Medical
        elif agent == "medical":
            response = get_medical_response(message, user_emotional_state)

            # ✅ Evaluate medical response quality
            evaluation = evaluate_response(message, response)
            if evaluation.get("quality") == "bad":
                print("DEBUG: Medical response flagged as bad. Replacing with safe fallback.")
                response = SAFE_FALLBACK

        # 9️⃣ Wellness
        else:
            response = get_wellness_response(display_message, history, user_emotional_state)

            # ✅ Evaluate wellness response quality
            evaluation = evaluate_response(message, response)
            if evaluation.get("quality") == "bad":
                print("DEBUG: Wellness response flagged as bad. Replacing with safe fallback.")
                response = SAFE_FALLBACK

        # 🔟 Save assistant response
        supabase.table("messages").insert({
            "conversation_id": conversation_id,
            "role": "assistant",
            "content": response
        }).execute()

        return response, agent, risk

    except Exception as e:
        print("DB ERROR:", e)
        return f"System Error: {str(e)}", "system", {"risk_level": "unknown", "category": "unknown"}