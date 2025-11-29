"""
Claim Understanding Service
Parses a medical statement into structured metadata.
"""

from dataclasses import dataclass
from typing import List
import re


CLAIM_TYPE_KEYWORDS = {
    "treatment": ["treat", "treatment", "therapy", "cures", "heal", "reverse"],
    "prevention": ["prevent", "reduce risk", "protects", "boost immunity"],
    "diagnosis": ["diagnose", "detect", "screening", "test"],
    "supplement": ["supplement", "vitamin", "herb", "natural", "remedy"],
    "cause": ["causes", "leads to", "trigger", "results in"],
    "mechanism": ["mechanism", "pathway", "process"],
    "risk_factor": ["risk factor", "increase risk", "associated with"],
}


@dataclass
class ClaimAnalysis:
    original_text: str
    core_claim: str
    claim_type: str
    entities: List[str]


class ClaimUnderstandingService:
    """Lightweight NLP heuristics for extracting claim metadata."""

    def analyze(self, text: str) -> ClaimAnalysis:
        normalized = text.strip()
        claim_type = self._detect_claim_type(normalized)
        entities = self._extract_entities(normalized)
        core_claim = self._extract_core_claim(normalized)

        return ClaimAnalysis(
            original_text=text,
            core_claim=core_claim,
            claim_type=claim_type,
            entities=entities,
        )

    def _detect_claim_type(self, text: str) -> str:
        text_lower = text.lower()
        for category, keywords in CLAIM_TYPE_KEYWORDS.items():
            if any(keyword in text_lower for keyword in keywords):
                return category
        return "general"

    def _extract_entities(self, text: str) -> List[str]:
        # naive extraction of capitalized medical terms
        tokens = re.findall(r"[A-Za-z][a-z]+", text)
        entities = set()
        for token in tokens:
            if token.lower() not in {"the", "and", "or", "with", "for", "can", "may"}:
                entities.add(token)
        return list(entities)[:10]

    def _extract_core_claim(self, text: str) -> str:
        # Remove trailing explanations, keep first sentence
        sentences = re.split(r"[.?!]", text)
        return sentences[0].strip() if sentences else text.strip()


_claim_understanding_instance: ClaimUnderstandingService | None = None


def get_claim_understanding_service() -> ClaimUnderstandingService:
    global _claim_understanding_instance
    if _claim_understanding_instance is None:
        _claim_understanding_instance = ClaimUnderstandingService()
    return _claim_understanding_instance

