"""
Explanation Generation Service
Generates human-readable explanations for claim verification results
"""

from typing import Dict, List
from transformers import pipeline
import torch

class ExplanationGenerator:
    """Generate explanations for claim verification results"""
    
    def __init__(self):
        """Initialize explanation generator"""
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        
        # Try to load a summarization model
        try:
            self.summarizer = pipeline(
                "summarization",
                model="facebook/bart-large-cnn",
                device=0 if self.device == "cuda" else -1
            )
        except Exception as e:
            print(f"Warning: Could not load summarization model: {e}")
            self.summarizer = None
    
    def generate_explanation(
        self,
        claim: str,
        verdict: str,
        confidence: float,
        entities: Dict[str, List[str]],
        sources: List[Dict]
    ) -> str:
        """
        Generate explanation for claim verification
        
        Args:
            claim: Original claim
            verdict: Verification verdict
            confidence: Confidence score
            entities: Extracted entities
            sources: Verified sources
            
        Returns:
            Generated explanation text
        """
        # Build explanation using template-based approach
        explanation_parts = []
        
        # Start with verdict context
        verdict_explanations = {
            "true": "This claim is supported by medical evidence and research.",
            "false": "This claim is contradicted by medical evidence and research.",
            "partly-true": "This claim contains some accurate information but also includes inaccuracies or oversimplifications.",
            "unverified": "This claim cannot be fully verified with current medical knowledge and available sources."
        }
        
        explanation_parts.append(verdict_explanations.get(verdict, verdict_explanations["unverified"]))
        
        # Add entity context
        if entities.get("disease"):
            diseases = ", ".join(entities["disease"][:3])
            explanation_parts.append(f"Regarding {diseases}, medical research shows:")
        
        # Add confidence context
        if confidence >= 0.8:
            explanation_parts.append("The evidence for this conclusion is strong.")
        elif confidence >= 0.6:
            explanation_parts.append("The evidence for this conclusion is moderate.")
        else:
            explanation_parts.append("The evidence for this conclusion is limited.")
        
        # Add source context
        if sources:
            source_names = [s.get("name", "Medical source") for s in sources[:3]]
            explanation_parts.append(f"This assessment is based on information from {', '.join(source_names)}.")
        
        # Add specific explanation based on verdict
        if verdict == "false":
            explanation_parts.append(
                "Medical professionals and scientific research do not support this claim. "
                "Always consult qualified healthcare providers for medical advice."
            )
        elif verdict == "partly-true":
            explanation_parts.append(
                "While some aspects of this claim may have basis in research, "
                "it is important to verify details with medical professionals and avoid oversimplification."
            )
        elif verdict == "true":
            explanation_parts.append(
                "This claim aligns with current medical understanding and evidence-based practices."
            )
        else:
            explanation_parts.append(
                "More research is needed to fully evaluate this claim. "
                "Consult with healthcare professionals for personalized medical advice."
            )
        
        # Combine explanation
        explanation = " ".join(explanation_parts)
        
        # Optionally use summarization model to refine
        if self.summarizer and len(explanation) > 200:
            try:
                # Create a longer context for summarization
                context = f"Claim: {claim}. {explanation}"
                summarized = self.summarizer(
                    context,
                    max_length=150,
                    min_length=50,
                    do_sample=False
                )
                explanation = summarized[0]["summary_text"]
            except Exception as e:
                print(f"Error in summarization: {e}")
                # Use original explanation
        
        return explanation
    
    def generate_rewrite(self, claim: str, verdict: str, explanation: str) -> str:
        """
        Generate a rewritten, accurate version of the claim
        
        Args:
            claim: Original claim
            verdict: Verification verdict
            explanation: Generated explanation
            
        Returns:
            Rewritten accurate claim
        """
        if verdict == "true":
            return claim  # Already accurate
        
        # Extract key entities and create accurate statement
        rewrite_templates = {
            "false": "This claim is not supported by medical evidence. ",
            "partly-true": "While some aspects may be relevant, this claim requires clarification: ",
            "unverified": "This claim needs further verification. "
        }
        
        prefix = rewrite_templates.get(verdict, "")
        
        # Try to extract the core medical concept
        if "cure" in claim.lower():
            rewrite = prefix + "Medical treatments should be discussed with healthcare professionals. " + \
                     "There is no single 'cure' for most conditions, and treatment effectiveness varies."
        elif "prevent" in claim.lower():
            rewrite = prefix + "Prevention strategies should be based on evidence-based guidelines from medical authorities."
        else:
            rewrite = prefix + "Please consult with qualified healthcare professionals for accurate medical information."
        
        return rewrite

# Global instance
_explanation_generator_instance = None

def get_explanation_generator() -> ExplanationGenerator:
    """Get or create explanation generator instance"""
    global _explanation_generator_instance
    if _explanation_generator_instance is None:
        _explanation_generator_instance = ExplanationGenerator()
    return _explanation_generator_instance

