"""
Analysis Router
Main endpoint for claim verification
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime
import time

from services.claim_understanding import get_claim_understanding_service
from services.evidence_retriever import get_evidence_retriever
from services.evaluation_engine import get_evaluation_engine
from services.safety_layer import get_safety_layer, SafetyResult
from utils.text_cleaner import clean_text, is_valid_claim

router = APIRouter()

class ClaimRequest(BaseModel):
    """Request model for claim analysis"""
    claim: str = Field(..., min_length=10, description="Medical claim to verify")
    language: Optional[str] = Field(default="en", description="Language code")

class Citation(BaseModel):
    title: str
    type: Optional[str] = None
    year: Optional[int] = None
    summary: Optional[str] = None
    source: Optional[str] = None
    url: Optional[str] = None


class AnalysisResponse(BaseModel):
    claim: str
    verdict: str
    confidence: float
    evidence_strength: str
    reasoning: str
    citations: List[Citation]
    model_agreement: bool
    processing_time_ms: float
    timestamp: str

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_claim(request: ClaimRequest):
    """
    Analyze and verify a medical claim
    
    This endpoint performs:
    1. Entity extraction
    2. Claim classification
    3. Fact verification
    4. Explanation generation
    """
    start_time = time.time()
    
    # Clean and validate claim
    cleaned_claim = clean_text(request.claim)
    
    if not is_valid_claim(cleaned_claim):
        raise HTTPException(
            status_code=400,
            detail="Invalid claim. Please provide a medical claim with sufficient detail."
        )
    
    try:
        claim_service = get_claim_understanding_service()
        retriever = get_evidence_retriever()
        evaluator = get_evaluation_engine()
        safety_layer = get_safety_layer()

        claim_info = claim_service.analyze(cleaned_claim)
        evidence_items = retriever.fetch(claim_info.core_claim, claim_info.entities)
        evaluation = evaluator.evaluate(claim_info, evidence_items)
        safety_result: SafetyResult = safety_layer.enforce(
            cleaned_claim,
            evaluation.verdict,
            evaluation.confidence,
        )

        reasoning_text = "\n".join(evaluation.reasoning_steps)
        processing_time = (time.time() - start_time) * 1000

        return AnalysisResponse(
            claim=cleaned_claim,
            verdict=safety_result.verdict,
            confidence=round(safety_result.confidence, 2),
            evidence_strength=evaluation.evidence_strength,
            reasoning=reasoning_text,
            citations=evaluation.citations,
            model_agreement=evaluation.model_agreement,
            processing_time_ms=round(processing_time, 2),
            timestamp=datetime.utcnow().isoformat(),
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing claim: {str(e)}")

@router.post("/verify")
async def verify_claim(request: ClaimRequest):
    """
    Alias for /analyze endpoint for backward compatibility
    """
    return await analyze_claim(request)



