"""
Claim Classification Service
Classifies medical claims as True/False/Partially True/Unverified using NLI models
"""

from transformers import pipeline
from typing import Dict, Tuple
import torch

class ClaimClassifier:
    """Classify medical claims using Natural Language Inference"""
    
    def __init__(self):
        """Initialize the classification pipeline"""
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        
        # Use a lightweight NLI model
        # Options: "facebook/bart-large-mnli", "roberta-large-mnli", "microsoft/deberta-base-mnli"
        model_name = "facebook/bart-large-mnli"
        
        try:
            self.nli_pipeline = pipeline(
                "zero-shot-classification",
                model=model_name,
                device=0 if self.device == "cuda" else -1
            )
        except Exception as e:
            print(f"Warning: Could not load NLI model: {e}")
            print("Using fallback classification")
            self.nli_pipeline = None
    
    def classify_claim(self, claim: str) -> Tuple[str, float]:
        """
        Classify a medical claim
        
        Args:
            claim: Medical claim text
            
        Returns:
            Tuple of (verdict, confidence_score)
        """
        if not claim:
            return ("unverified", 0.0)
        
        # Candidate labels for classification
        candidate_labels = [
            "This claim is true and supported by medical evidence",
            "This claim is false and contradicted by medical evidence",
            "This claim is partially true but contains inaccuracies",
            "This claim cannot be verified with current medical knowledge"
        ]
        
        if self.nli_pipeline:
            try:
                result = self.nli_pipeline(claim, candidate_labels)
                
                # Map labels to verdicts
                label_to_verdict = {
                    "This claim is true and supported by medical evidence": "true",
                    "This claim is false and contradicted by medical evidence": "false",
                    "This claim is partially true but contains inaccuracies": "partly-true",
                    "This claim cannot be verified with current medical knowledge": "unverified"
                }
                
                top_label = result["labels"][0]
                confidence = result["scores"][0]
                
                verdict = label_to_verdict.get(top_label, "unverified")
                
                return (verdict, float(confidence))
            except Exception as e:
                print(f"Error in NLI classification: {e}")
                return self._fallback_classify(claim)
        else:
            return self._fallback_classify(claim)
    
    def _fallback_classify(self, claim: str) -> Tuple[str, float]:
        """
        Fallback keyword-based classification
        
        Args:
            claim: Medical claim text
            
        Returns:
            Tuple of (verdict, confidence_score)
        """
        claim_lower = claim.lower()
        
        # False claim indicators
        false_indicators = [
            "cures", "miracle", "instant", "guaranteed", "100% effective",
            "doctors hate", "secret", "big pharma", "conspiracy"
        ]
        
        # True claim indicators
        true_indicators = [
            "studies show", "research indicates", "clinical trial",
            "peer-reviewed", "medical evidence", "scientific consensus"
        ]
        
        # Partially true indicators
        partial_indicators = [
            "may help", "might", "some evidence", "limited studies",
            "requires more research", "preliminary"
        ]
        
        false_count = sum(1 for indicator in false_indicators if indicator in claim_lower)
        true_count = sum(1 for indicator in true_indicators if indicator in claim_lower)
        partial_count = sum(1 for indicator in partial_indicators if indicator in claim_lower)
        
        # Determine verdict
        if false_count > true_count and false_count > partial_count:
            return ("false", 0.75)
        elif true_count > false_count and true_count > partial_count:
            return ("true", 0.80)
        elif partial_count > 0:
            return ("partly-true", 0.70)
        else:
            return ("unverified", 0.50)

# Global instance
_classifier_instance = None

def get_classifier() -> ClaimClassifier:
    """Get or create classifier instance"""
    global _classifier_instance
    if _classifier_instance is None:
        _classifier_instance = ClaimClassifier()
    return _classifier_instance

