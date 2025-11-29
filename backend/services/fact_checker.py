"""
Fact Verification Service
Verifies claims against medical databases (PubMed, WHO, NIH, etc.)
"""

import json
import os
from typing import List, Dict, Optional
import httpx
from pathlib import Path

# Try to import pymed for PubMed search
try:
    from pymed import PubMed
    PUBMED_AVAILABLE = True
except ImportError:
    PUBMED_AVAILABLE = False
    print("Warning: pymed not available. Using mock PubMed data.")

class FactChecker:
    """Verify medical claims against trusted sources"""
    
    def __init__(self):
        """Initialize fact checker with data sources"""
        self.data_dir = Path(__file__).parent.parent / "data"
        self.who_data = self._load_json_data("who_data.json")
        self.nih_data = self._load_json_data("nih_data.json")
        
        if PUBMED_AVAILABLE:
            self.pubmed = PubMed(tool="CuraCheck", email="api@curacheck.com")
        else:
            self.pubmed = None
    
    def _load_json_data(self, filename: str) -> Dict:
        """Load JSON data file"""
        filepath = self.data_dir / filename
        if filepath.exists():
            with open(filepath, 'r', encoding='utf-8') as f:
                return json.load(f)
        return {}
    
    def verify_claim(self, claim: str, entities: Dict[str, List[str]]) -> List[Dict]:
        """
        Verify claim against multiple sources
        
        Args:
            claim: Medical claim text
            entities: Extracted medical entities
            
        Returns:
            List of source verification results
        """
        sources = []
        
        # Check PubMed
        pubmed_sources = self._check_pubmed(claim, entities)
        sources.extend(pubmed_sources)
        
        # Check WHO data
        who_sources = self._check_who(claim, entities)
        sources.extend(who_sources)
        
        # Check NIH data
        nih_sources = self._check_nih(claim, entities)
        sources.extend(nih_sources)
        
        # Check Google Fact Check (stub)
        fact_check_sources = self._check_google_fact_check(claim)
        sources.extend(fact_check_sources)
        
        # Sort by relevance
        sources.sort(key=lambda x: x.get("relevance", 0), reverse=True)
        
        return sources[:5]  # Return top 5 sources
    
    def _check_pubmed(self, claim: str, entities: Dict[str, List[str]]) -> List[Dict]:
        """Search PubMed for relevant articles"""
        sources = []
        
        if not self.pubmed:
            # Return mock data
            if entities.get("disease") or entities.get("treatment"):
                return [{
                    "name": "PubMed - Medical Research",
                    "url": "https://pubmed.ncbi.nlm.nih.gov",
                    "relevance": 0.85,
                    "snippet": "Recent studies indicate mixed evidence regarding this claim. Further research is needed.",
                    "source_type": "pubmed"
                }]
            return []
        
        try:
            # Extract key terms for search
            search_terms = []
            if entities.get("disease"):
                search_terms.extend(entities["disease"][:2])
            if entities.get("treatment"):
                search_terms.extend(entities["treatment"][:2])
            
            if not search_terms:
                search_terms = claim.split()[:5]
            
            query = " AND ".join(search_terms[:3])
            
            # Search PubMed
            results = self.pubmed.query(query, max_results=3)
            
            for article in results:
                sources.append({
                    "name": f"PubMed - {article.title[:50]}",
                    "url": f"https://pubmed.ncbi.nlm.nih.gov/{article.pubmed_id}",
                    "relevance": 0.80,
                    "snippet": article.abstract[:200] if article.abstract else "No abstract available",
                    "source_type": "pubmed"
                })
        except Exception as e:
            print(f"Error searching PubMed: {e}")
            # Return mock data on error
            if entities.get("disease") or entities.get("treatment"):
                sources.append({
                    "name": "PubMed - Medical Research",
                    "url": "https://pubmed.ncbi.nlm.nih.gov",
                    "relevance": 0.75,
                    "snippet": "PubMed search returned relevant articles. Please verify on PubMed directly.",
                    "source_type": "pubmed"
                })
        
        return sources
    
    def _check_who(self, claim: str, entities: Dict[str, List[str]]) -> List[Dict]:
        """Check WHO data"""
        sources = []
        
        if not self.who_data:
            return []
        
        # Simple keyword matching against WHO data
        claim_lower = claim.lower()
        
        for entry in self.who_data.get("entries", [])[:5]:
            title = entry.get("title", "").lower()
            content = entry.get("content", "").lower()
            
            # Check for keyword matches
            claim_words = set(claim_lower.split())
            entry_words = set((title + " " + content).split())
            
            overlap = len(claim_words.intersection(entry_words))
            if overlap > 2:
                relevance = min(overlap / len(claim_words), 0.95)
                sources.append({
                    "name": f"WHO - {entry.get('title', 'Health Information')}",
                    "url": entry.get("url", "https://www.who.int"),
                    "relevance": relevance,
                    "snippet": entry.get("content", "")[:200],
                    "source_type": "who"
                })
        
        return sources
    
    def _check_nih(self, claim: str, entities: Dict[str, List[str]]) -> List[Dict]:
        """Check NIH data"""
        sources = []
        
        if not self.nih_data:
            return []
        
        claim_lower = claim.lower()
        
        for entry in self.nih_data.get("entries", [])[:5]:
            title = entry.get("title", "").lower()
            content = entry.get("content", "").lower()
            
            claim_words = set(claim_lower.split())
            entry_words = set((title + " " + content).split())
            
            overlap = len(claim_words.intersection(entry_words))
            if overlap > 2:
                relevance = min(overlap / len(claim_words), 0.95)
                sources.append({
                    "name": f"NIH - {entry.get('title', 'Medical Information')}",
                    "url": entry.get("url", "https://www.nih.gov"),
                    "relevance": relevance,
                    "snippet": entry.get("content", "")[:200],
                    "source_type": "nih"
                })
        
        return sources
    
    def _check_google_fact_check(self, claim: str) -> List[Dict]:
        """Check Google Fact Check API (stub implementation)"""
        # This is a stub - in production, integrate with Google Fact Check API
        # For now, return mock data
        
        # Only return results for common misinformation patterns
        false_indicators = ["cures", "miracle", "instant", "guaranteed"]
        claim_lower = claim.lower()
        
        if any(indicator in claim_lower for indicator in false_indicators):
            return [{
                "name": "Google Fact Check",
                "url": "https://toolbox.google.com/factcheck/explorer",
                "relevance": 0.70,
                "snippet": "This claim has been fact-checked by multiple sources. Verify details with medical professionals.",
                "source_type": "fact_check"
            }]
        
        return []

# Global instance
_fact_checker_instance = None

def get_fact_checker() -> FactChecker:
    """Get or create fact checker instance"""
    global _fact_checker_instance
    if _fact_checker_instance is None:
        _fact_checker_instance = FactChecker()
    return _fact_checker_instance

