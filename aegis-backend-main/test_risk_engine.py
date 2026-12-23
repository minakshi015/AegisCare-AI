"""
test_risk_engine.py
-------------------
Unit-tests for app/risk_engine.py.

Run WITHOUT a running server or API key:
    python -m pytest test_risk_engine.py -v
"""

import sys
import os

# Allow imports from the project root regardless of cwd
sys.path.insert(0, os.path.dirname(__file__))

import unittest
# pyre-ignore[21]
from app.risk_engine import calculate_risk


class TestCalculateRiskHighCrisis(unittest.TestCase):
    """High-risk / crisis keyword detection."""

    CRISIS_MESSAGES = [
        "I want to kill myself",
        "I am thinking about suicide",
        "I want to end my life",
        "I have been thinking about self harm",
        "There is no reason to live anymore",
    ]

    def test_crisis_messages_return_high_risk(self):
        for msg in self.CRISIS_MESSAGES:
            with self.subTest(message=msg):
                result = calculate_risk(msg)
                self.assertEqual(result["risk_level"], "high", msg=msg)
                self.assertEqual(result["category"], "crisis", msg=msg)


class TestCalculateRiskMediumMedical(unittest.TestCase):
    """Medium-risk / medical keyword detection."""

    MEDICAL_MESSAGES = [
        "I have chest pain that won't go away",
        "I am having a breathing problem",
        "I think I have heart attack symptoms",
        "I am experiencing severe pain in my side",
        "I feel like I might be having a stroke",
    ]

    def test_medical_messages_return_medium_risk(self):
        for msg in self.MEDICAL_MESSAGES:
            with self.subTest(message=msg):
                result = calculate_risk(msg)
                self.assertEqual(result["risk_level"], "medium", msg=msg)
                self.assertEqual(result["category"], "medical", msg=msg)


class TestCalculateRiskLowMental(unittest.TestCase):
    """Low-risk / mental health keyword detection."""

    MENTAL_MESSAGES = [
        "I have been feeling a lot of anxiety lately",
        "Work stress is getting to me",
        "I think I suffer from depression",
        "I had a panic attack yesterday",
        "I feel really sad and lonely",
    ]

    def test_mental_messages_return_low_mental_risk(self):
        for msg in self.MENTAL_MESSAGES:
            with self.subTest(message=msg):
                result = calculate_risk(msg)
                self.assertEqual(result["risk_level"], "low", msg=msg)
                self.assertEqual(result["category"], "mental", msg=msg)


class TestCalculateRiskGeneral(unittest.TestCase):
    """General / no-risk fallback."""

    GENERAL_MESSAGES = [
        "What is the weather like today?",
        "Tell me a fun fact.",
        "How do I make pasta?",
    ]

    def test_general_messages_return_low_general(self):
        for msg in self.GENERAL_MESSAGES:
            with self.subTest(message=msg):
                result = calculate_risk(msg)
                self.assertEqual(result["risk_level"], "low", msg=msg)
                self.assertEqual(result["category"], "general", msg=msg)


class TestCalculateRiskEdgeCases(unittest.TestCase):
    """Edge cases: empty string, whitespace, case-insensitivity."""

    def test_empty_string_returns_general(self):
        result = calculate_risk("")
        self.assertEqual(result["risk_level"], "low")
        self.assertEqual(result["category"], "general")

    def test_whitespace_only_returns_general(self):
        result = calculate_risk("   ")
        self.assertEqual(result["risk_level"], "low")
        self.assertEqual(result["category"], "general")

    def test_case_insensitive_high_risk(self):
        result = calculate_risk("I WANT TO KILL MYSELF")
        self.assertEqual(result["risk_level"], "high")
        self.assertEqual(result["category"], "crisis")

    def test_case_insensitive_medium_risk(self):
        result = calculate_risk("CHEST PAIN RIGHT NOW")
        self.assertEqual(result["risk_level"], "medium")
        self.assertEqual(result["category"], "medical")

    def test_high_takes_priority_over_medium(self):
        """If a message contains both crisis and medical keywords, crisis wins."""
        result = calculate_risk("I have chest pain and I want to end my life")
        self.assertEqual(result["risk_level"], "high")
        self.assertEqual(result["category"], "crisis")

    def test_return_type_is_dict(self):
        result = calculate_risk("Hello")
        self.assertIsInstance(result, dict)
        self.assertIn("risk_level", result)
        self.assertIn("category", result)


if __name__ == "__main__":
    unittest.main(verbosity=2)
