"""
Confidence scoring utilities for the upgraded evaluation pipeline.
"""

from __future__ import annotations

from typing import Dict, List


def compute_confidence_score(
    *,
    consistency_with_evidence: float,
    high_quality_studies: int,
    recency_score: float,
    internal_model_convergence: float,
) -> float:
    """Weighted confidence formula."""

    quality_component = min(high_quality_studies / 3, 1.0)

    confidence = (
        0.35 * consistency_with_evidence
        + 0.25 * quality_component
        + 0.20 * recency_score
        + 0.20 * internal_model_convergence
    )

    return round(max(0.0, min(confidence, 1.0)) * 100, 2)


def normalize_score(score: float, min_val: float = 0.0, max_val: float = 1.0) -> float:
    if max_val == min_val:
        return 0.0
    normalized = (score - min_val) / (max_val - min_val)
    return max(0.0, min(1.0, normalized))


def aggregate_verdict_scores(scores: Dict[str, float]) -> str:
    if not scores:
        return "unverified"
    max_verdict = max(scores.items(), key=lambda x: x[1])
    if max_verdict[1] < 0.5:
        return "unverified"
    return max_verdict[0]


def calculate_source_relevance(source_text: str, claim: str, entity_matches: int) -> float:
    claim_words = set(claim.lower().split())
    source_words = set(source_text.lower().split())
    overlap = len(claim_words.intersection(source_words))
    total_words = len(claim_words)
    if total_words == 0:
        return 0.0
    word_match_score = overlap / total_words
    entity_boost = min(entity_matches * 0.1, 0.3)
    relevance = word_match_score * 0.7 + entity_boost
    return min(1.0, relevance)

