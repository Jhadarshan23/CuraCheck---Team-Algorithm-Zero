"""
NLP Entity Extraction Service
Extracts medical entities from claims using HuggingFace models
"""

from transformers import AutoTokenizer, AutoModelForTokenClassification, pipeline
from typing import Dict, List, Optional
import torch

class MedicalEntityExtractor:
    """Extract medical entities from text using NLP models"""
    
    def __init__(self):
        """Initialize the entity extraction pipeline"""
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        
        # Use a lightweight NER model
        # For production, consider: "dbmdz/bert-large-cased-finetuned-conll03-english"
        # Using a smaller model for faster inference
        model_name = "dslim/bert-base-NER"
        
        try:
            self.tokenizer = AutoTokenizer.from_pretrained(model_name)
            self.model = AutoModelForTokenClassification.from_pretrained(model_name)
            self.ner_pipeline = pipeline(
                "ner",
                model=self.model,
                tokenizer=self.tokenizer,
                aggregation_strategy="simple",
                device=0 if self.device == "cuda" else -1
            )
        except Exception as e:
            print(f"Warning: Could not load NER model: {e}")
            print("Using fallback entity extraction")
            self.ner_pipeline = None
    
    def extract_entities(self, text: str) -> Dict[str, List[str]]:
        """
        Extract medical entities from text
        
        Args:
            text: Input claim text
            
        Returns:
            Dictionary with entity types and values
        """
        if not text:
            return {
                "disease": [],
                "treatment": [],
                "remedy": [],
                "symptom": [],
                "medical_entities": []
            }
        
        entities = {
            "disease": [],
            "treatment": [],
            "remedy": [],
            "symptom": [],
            "medical_entities": []
        }
        
        # Use NER pipeline if available
        if self.ner_pipeline:
            try:
                ner_results = self.ner_pipeline(text)
                
                # Map NER labels to medical categories
                for entity in ner_results:
                    entity_text = entity.get("word", "").strip()
                    entity_label = entity.get("entity_group", "").upper()
                    confidence = entity.get("score", 0.0)
                    
                    if confidence > 0.5 and entity_text:
                        # Categorize entities
                        if entity_label in ["PER", "ORG"]:
                            # Medical organizations or people
                            entities["medical_entities"].append(entity_text)
                        else:
                            # Try to categorize based on keywords
                            categorized = self._categorize_entity(entity_text, text)
                            if categorized:
                                entities[categorized].append(entity_text)
                            else:
                                entities["medical_entities"].append(entity_text)
            except Exception as e:
                print(f"Error in NER extraction: {e}")
                # Fallback to keyword-based extraction
                entities = self._fallback_extraction(text)
        else:
            # Fallback extraction
            entities = self._fallback_extraction(text)
        
        # Remove duplicates and clean
        for key in entities:
            entities[key] = list(set(entities[key]))
        
        return entities
    
    def _categorize_entity(self, entity: str, context: str) -> Optional[str]:
        """
        Categorize entity based on context and keywords
        
        Args:
            entity: Entity text
            context: Full claim context
            
        Returns:
            Category name or None
        """
        entity_lower = entity.lower()
        context_lower = context.lower()
        
        # Disease keywords
        disease_keywords = ["cancer", "diabetes", "flu", "covid", "virus", "infection", 
                          "disease", "illness", "condition", "syndrome"]
        if any(kw in context_lower for kw in disease_keywords):
            if any(kw in entity_lower for kw in disease_keywords):
                return "disease"
        
        # Treatment keywords
        treatment_keywords = ["medicine", "drug", "antibiotic", "therapy", "treatment",
                            "medication", "prescription"]
        if any(kw in context_lower for kw in treatment_keywords):
            if any(kw in entity_lower for kw in treatment_keywords):
                return "treatment"
        
        # Remedy keywords
        remedy_keywords = ["garlic", "vitamin", "supplement", "herb", "natural", "home remedy",
                          "cure", "prevent"]
        if any(kw in context_lower for kw in remedy_keywords):
            if any(kw in entity_lower for kw in remedy_keywords):
                return "remedy"
        
        # Symptom keywords
        symptom_keywords = ["pain", "fever", "cough", "headache", "nausea", "symptom",
                          "ache", "fatigue"]
        if any(kw in context_lower for kw in symptom_keywords):
            if any(kw in entity_lower for kw in symptom_keywords):
                return "symptom"
        
        return None
    
    def _fallback_extraction(self, text: str) -> Dict[str, List[str]]:
        """
        Fallback keyword-based entity extraction
        
        Args:
            text: Input text
            
        Returns:
            Dictionary of extracted entities
        """
        import re
        
        entities = {
            "disease": [],
            "treatment": [],
            "remedy": [],
            "symptom": [],
            "medical_entities": []
        }
        
        # Common medical terms
        disease_patterns = [
            r'\b(cancer|diabetes|flu|covid|coronavirus|virus|infection|disease|illness)\b',
            r'\b(hypertension|asthma|arthritis|pneumonia|bronchitis)\b'
        ]
        
        treatment_patterns = [
            r'\b(medicine|drug|antibiotic|therapy|treatment|medication)\b',
            r'\b(aspirin|penicillin|insulin|vaccine)\b'
        ]
        
        remedy_patterns = [
            r'\b(garlic|vitamin\s+[a-z]|supplement|herb|natural\s+remedy)\b',
            r'\b(ginger|turmeric|honey|lemon)\b'
        ]
        
        symptom_patterns = [
            r'\b(pain|fever|cough|headache|nausea|symptom|ache|fatigue)\b',
            r'\b(dizziness|vomiting|diarrhea|constipation)\b'
        ]
        
        # Extract matches
        for pattern in disease_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            entities["disease"].extend(matches)
        
        for pattern in treatment_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            entities["treatment"].extend(matches)
        
        for pattern in remedy_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            entities["remedy"].extend(matches)
        
        for pattern in symptom_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            entities["symptom"].extend(matches)
        
        return entities

# Global instance
_extractor_instance = None

def get_extractor() -> MedicalEntityExtractor:
    """Get or create entity extractor instance"""
    global _extractor_instance
    if _extractor_instance is None:
        _extractor_instance = MedicalEntityExtractor()
    return _extractor_instance

