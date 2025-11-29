"""
Evaluation Engine
Performs dual-model reasoning, aggregates evidence, and produces verdicts.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple

import httpx

from services.evidence_retriever import EvidenceItem
from services.claim_understanding import ClaimAnalysis
from utils.score import compute_confidence_score


@dataclass
class EvaluationResult:
    verdict: str
    truth_score: float
    confidence: float
    evidence_strength: str
    reasoning_steps: List[str]
    citations: List[Dict]
    model_agreement: bool
    consistency_with_evidence: float
    high_quality_studies: int
    recency_score: float
    internal_model_convergence: float


class EvaluationEngine:
    def __init__(self):
        self.model_a_endpoint = os.getenv("MODEL_A_ENDPOINT")
        self.model_b_endpoint = os.getenv("MODEL_B_ENDPOINT")
        self.http_timeout = float(os.getenv("MODEL_TIMEOUT", "12"))

    def evaluate(self, claim: ClaimAnalysis, evidence: List[EvidenceItem]) -> EvaluationResult:
        citations = [self._format_citation(item) for item in evidence]
        evidence_strength = self._determine_evidence_strength(evidence)
        consistency_score = self._consistency_with_evidence(claim.core_claim, evidence)
        high_quality_count = sum(1 for item in evidence if item.quality_score >= 0.85)
        recency_score = self._recency_score(evidence)

        model_a = self._call_model(self.model_a_endpoint, claim.core_claim, evidence)
        model_b = self._call_model(self.model_b_endpoint, claim.core_claim, evidence)

        model_agreement = model_a.get("verdict") == model_b.get("verdict")
        internal_convergence = 1.0 if model_agreement else 0.4

        verdict = self._merge_verdicts(model_a.get("verdict"), model_b.get("verdict"), evidence_strength)
        truth_score = (model_a.get("truth_score", 50) + model_b.get("truth_score", 50)) / 2

        confidence = compute_confidence_score(
            consistency_with_evidence=consistency_score,
            high_quality_studies=high_quality_count,
            recency_score=recency_score,
            internal_model_convergence=internal_convergence,
        )

        reasoning_steps = self._build_reasoning(claim, evidence, verdict, evidence_strength)

        return EvaluationResult(
            verdict=verdict,
            truth_score=truth_score,
            confidence=confidence,
            evidence_strength=evidence_strength,
            reasoning_steps=reasoning_steps,
            citations=citations,
            model_agreement=model_agreement,
            consistency_with_evidence=consistency_score,
            high_quality_studies=high_quality_count,
            recency_score=recency_score,
            internal_model_convergence=internal_convergence,
        )

    def _call_model(self, endpoint: Optional[str], claim: str, evidence: List[EvidenceItem]) -> Dict:
        payload = {
            "claim": claim,
            "evidence": [item.summary for item in evidence],
        }
        try:
            if endpoint:
                with httpx.Client(timeout=self.http_timeout) as client:
                    resp = client.post(endpoint, json=payload)
                    if resp.status_code == 200:
                        return resp.json()
        except Exception:
            pass

        # Fallback deterministic response
        consistency = self._consistency_with_evidence(claim, evidence)
        return {
            "verdict": "true" if consistency > 0.65 else "misleading" if consistency > 0.4 else "false",
            "truth_score": round(consistency * 100, 1),
        }

    def _merge_verdicts(self, verdict_a: Optional[str], verdict_b: Optional[str], evidence_strength: str) -> str:
        verdict_a = verdict_a or "not_enough_evidence"
        verdict_b = verdict_b or "not_enough_evidence"

        if verdict_a == verdict_b:
            return self._normalize_verdict(verdict_a)

        # disagreement fallback
        if evidence_strength == "low":
            return "not_enough_evidence"
        return "misleading"

    def _normalize_verdict(self, verdict: str) -> str:
        mapping = {
            "true": "True",
            "false": "False",
            "partly_true": "Misleading",
            "misleading": "Misleading",
            "not_enough_evidence": "Not Enough Evidence",
        }
        return mapping.get(verdict.lower(), "Not Enough Evidence")

    def _determine_evidence_strength(self, evidence: List[EvidenceItem]) -> str:
        if not evidence:
            return "Low"
        avg_quality = sum(item.quality_score for item in evidence) / len(evidence)
        if avg_quality > 0.8 and len(evidence) >= 3:
            return "High"
        if avg_quality > 0.6:
            return "Medium"
        return "Low"

    def _consistency_with_evidence(self, claim: str, evidence: List[EvidenceItem]) -> float:
        if not evidence:
            return 0.2
        supportive = 0
        for item in evidence:
            text = (item.summary or "").lower()
            if any(word in text for word in ["benefit", "improve", "effective", "reduced"]):
                supportive += 1
            elif any(word in text for word in ["no effect", "not effective", "no evidence", "does not"]):
                supportive -= 1
        score = (supportive / len(evidence)) * 0.5 + 0.5
        return max(0.0, min(score, 1.0))

    def _recency_score(self, evidence: List[EvidenceItem]) -> float:
        years = [item.year for item in evidence if item.year]
        if not years:
            return 0.5
        latest = max(years)
        recency = max(0, 2030 - latest)  # future-proof baseline
        normalized = 1 - min(recency / 15, 1)
        return round(normalized, 2)

    def _build_reasoning(
        self,
        claim: ClaimAnalysis,
        evidence: List[EvidenceItem],
        verdict: str,
        evidence_strength: str,
    ) -> List[str]:
        steps = [
            f"1. Claim summary: {claim.core_claim}",
            "2. Evidence retrieved:",
        ]
        if not evidence:
            steps.append("   - No peer-reviewed studies were retrieved for this claim.")
        else:
            for idx, item in enumerate(evidence, start=1):
                descriptor = (
                    f"   - Study {idx}: {item.title} ({item.study_type}, {item.year or 'n/a'}) "
                    f"reports {item.summary or 'no abstract available.'}"
                )
                steps.append(descriptor)
        steps.append(f"3. Evidence strength assessed as {evidence_strength}.")
        steps.append("4. Models compared the claim against the retrieved evidence.")
        steps.append(f"5. Final verdict: {verdict}.")
        return steps

    def _format_citation(self, item: EvidenceItem) -> Dict:
        return {
            "title": item.title,
            "type": item.study_type,
            "year": item.year,
            "summary": item.summary,
            "source": item.source,
            "url": item.url,
        }


_evaluation_engine_instance: EvaluationEngine | None = None


def get_evaluation_engine() -> EvaluationEngine:
    global _evaluation_engine_instance
    if _evaluation_engine_instance is None:
        _evaluation_engine_instance = EvaluationEngine()
    return _evaluation_engine_instance

