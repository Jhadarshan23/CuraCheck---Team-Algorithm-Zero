"""
Text cleaning and preprocessing utilities
"""

import re
from typing import List

def clean_text(text: str) -> str:
    """
    Clean and normalize input text
    
    Args:
        text: Raw input text
        
    Returns:
        Cleaned text
    """
    if not text:
        return ""
    
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    
    # Remove special characters but keep medical terms
    text = re.sub(r'[^\w\s\.\,\!\?\-]', '', text)
    
    # Strip leading/trailing whitespace
    text = text.strip()
    
    return text

def extract_sentences(text: str) -> List[str]:
    """
    Split text into sentences
    
    Args:
        text: Input text
        
    Returns:
        List of sentences
    """
    # Simple sentence splitting
    sentences = re.split(r'[.!?]+', text)
    sentences = [s.strip() for s in sentences if s.strip()]
    return sentences

def normalize_medical_term(term: str) -> str:
    """
    Normalize medical terminology
    
    Args:
        term: Medical term
        
    Returns:
        Normalized term
    """
    # Convert to lowercase
    term = term.lower()
    
    # Remove common prefixes/suffixes for matching
    term = re.sub(r'^(the|a|an)\s+', '', term)
    
    return term.strip()

def is_valid_claim(text: str, min_length: int = 10) -> bool:
    """
    Validate if text is a valid medical claim
    
    Args:
        text: Input text
        min_length: Minimum character length
        
    Returns:
        True if valid claim
    """
    if not text or len(text.strip()) < min_length:
        return False
    
    # Check for medical keywords
    medical_keywords = [
        'cure', 'treat', 'prevent', 'cause', 'symptom', 'disease',
        'medicine', 'drug', 'vaccine', 'vitamin', 'supplement',
        'health', 'medical', 'doctor', 'patient', 'diagnosis'
    ]
    
    text_lower = text.lower()
    has_medical_context = any(keyword in text_lower for keyword in medical_keywords)
    
    return has_medical_context or len(text) >= 50

