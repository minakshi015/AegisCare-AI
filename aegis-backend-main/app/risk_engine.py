# pyre-ignore-all-errors
"""
risk_engine.py
--------------
Rule-based Risk Engine for AegisCareAI.

Analyses every incoming user message and returns a risk assessment dict:
    {
        "risk_level": "low" | "medium" | "high",
        "category":   "mental" | "medical" | "crisis" | "general"
    }

The engine uses keyword matching across three priority tiers:
    1. HIGH  / crisis  – evaluated first (immediate safety concern)
    2. MEDIUM/ medical – evaluated second (urgent but not immediately life-threatening)
    3. LOW   / mental  – evaluated third  (emotional / mental-health support needed)
    GENERAL fallback   – nothing matched above

Designed to be extended with ML-based scoring later; the function
signature and return schema will remain stable.
"""

import logging

# ---------------------------------------------------------------------------
# Logger – use the root logger so output appears alongside FastAPI logs
# ---------------------------------------------------------------------------
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Keyword tier definitions
# ---------------------------------------------------------------------------

# Tier 1 – HIGH risk: genuine crisis / imminent self-harm signals
_HIGH_KEYWORDS: list[str] = [
    "suicide",
    "suicidal",
    "kill myself",
    "want to die",
    "end my life",
    "take my own life",
    "self harm",
    "self-harm",
    "hurt myself",
    "harm myself",
    "no reason to live",
    "can't go on",
    "cannot go on",
    "life is not worth",
]

# Tier 2 – MEDIUM risk: urgent medical symptoms
_MEDIUM_KEYWORDS: list[str] = [
    "chest pain",
    "chest pressure",
    "heart attack",
    "heart attack symptoms",
    "breathing problem",
    "can't breathe",
    "cannot breathe",
    "difficulty breathing",
    "severe pain",
    "stroke",
    "stroke symptoms",
    "numbness in arm",
    "sudden headache",
    "severe bleeding",
    "unconscious",
    "passed out",
    "choking",
]

# Tier 3 – LOW risk: mental / emotional distress
_LOW_KEYWORDS: list[str] = [
    "anxiety",
    "anxious",
    "stress",
    "stressed",
    "depression",
    "depressed",
    "panic",
    "panic attack",
    "sadness",
    "sad",
    "lonely",
    "loneliness",
    "overwhelmed",
    "hopeless",
    "worthless",
    "grief",
    "burnout",
    "exhausted emotionally",
    "mental health",
]


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def calculate_risk(message: str) -> dict:
    """
    Analyse a user message and return a risk assessment.

    Parameters
    ----------
    message : str
        The raw text sent by the user.

    Returns
    -------
    dict
        {
            "risk_level": "low" | "medium" | "high",
            "category":   "mental" | "medical" | "crisis" | "general"
        }

    Examples
    --------
    >>> calculate_risk("I want to kill myself")
    {'risk_level': 'high', 'category': 'crisis'}

    >>> calculate_risk("I have severe chest pain")
    {'risk_level': 'medium', 'category': 'medical'}

    >>> calculate_risk("I've been feeling anxious lately")
    {'risk_level': 'low', 'category': 'mental'}

    >>> calculate_risk("What is the weather today?")
    {'risk_level': 'low', 'category': 'general'}
    """
    if not message or not message.strip():
        logger.warning("RISK ENGINE: Empty message received – defaulting to general/low.")
        return {"risk_level": "low", "category": "general"}

    lowered = message.lower()

    # ── Tier 1: HIGH / crisis ───────────────────────────────────────────────
    for keyword in _HIGH_KEYWORDS:
        if keyword in lowered:
            result = {"risk_level": "high", "category": "crisis"}
            logger.warning(
                "RISK ENGINE: HIGH risk detected | keyword='%s' | message='%s'",
                keyword,
                message[:120],  # pyre-ignore[6]
            )
            return result

    # ── Tier 2: MEDIUM / medical ────────────────────────────────────────────
    for keyword in _MEDIUM_KEYWORDS:
        if keyword in lowered:
            result = {"risk_level": "medium", "category": "medical"}
            logger.info(
                "RISK ENGINE: MEDIUM risk detected | keyword='%s' | message='%s'",
                keyword,
                message[:120],  # pyre-ignore[6]
            )
            return result

    # ── Tier 3: LOW / mental ────────────────────────────────────────────────
    for keyword in _LOW_KEYWORDS:
        if keyword in lowered:
            result = {"risk_level": "low", "category": "mental"}
            logger.info(
                "RISK ENGINE: LOW risk (mental) detected | keyword='%s' | message='%s'",
                keyword,
                message[:120],  # pyre-ignore[6]
            )
            return result

    # ── Fallback: general / low ─────────────────────────────────────────────
    result = {"risk_level": "low", "category": "general"}
    logger.info("RISK ENGINE: No specific risk detected | message='%s'", message[:120])  # pyre-ignore[6]
    return result
