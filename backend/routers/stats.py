"""
Statistics Router
Analytics and statistics endpoints
"""

from fastapi import APIRouter
from typing import Dict, List
from datetime import datetime, timedelta
import random

router = APIRouter()

@router.get("/stats")
async def get_stats():
    """
    Get overall statistics
    
    Returns sample analytics data matching the frontend dashboard
    """
    # Generate mock statistics
    return {
        "total_claims_verified": 847234,
        "accuracy_rate": 0.942,
        "sources_connected": 127,
        "categories_tracked": 42,
        "verification_trends": {
            "last_6_months": [
                {"month": "Jan", "verified": 2400, "disputed": 1200, "unverified": 800},
                {"month": "Feb", "verified": 2810, "disputed": 1398, "unverified": 921},
                {"month": "Mar", "verified": 2000, "disputed": 9800, "unverified": 2290},
                {"month": "Apr", "verified": 2780, "disputed": 3908, "unverified": 2000},
                {"month": "May", "verified": 1890, "disputed": 4800, "unverified": 2181},
                {"month": "Jun", "verified": 2390, "disputed": 3800, "unverified": 2500}
            ]
        },
        "verdict_distribution": {
            "true": 0.35,
            "false": 0.25,
            "partly-true": 0.28,
            "unverified": 0.12
        },
        "category_breakdown": [
            {"category": "Home Remedies", "count": 2847, "trend": 24},
            {"category": "Supplements", "count": 1923, "trend": 18},
            {"category": "Diets", "count": 1654, "trend": -5},
            {"category": "Vaccines", "count": 1203, "trend": 12},
            {"category": "Drugs", "count": 987, "trend": 8},
            {"category": "Pandemics", "count": 654, "trend": 31}
        ],
        "recent_claims": [
            {
                "id": "ck_001",
                "claim": "Vitamin D deficiency causes depression",
                "verdict": "partly-true",
                "confidence": 0.78,
                "date": "2024-11-28",
                "source": "User Submitted"
            },
            {
                "id": "ck_002",
                "claim": "Coffee causes heart disease",
                "verdict": "false",
                "confidence": 0.92,
                "date": "2024-11-27",
                "source": "Social Media"
            },
            {
                "id": "ck_003",
                "claim": "Masks prevent 95% of COVID transmission",
                "verdict": "true",
                "confidence": 0.88,
                "date": "2024-11-26",
                "source": "News Article"
            },
            {
                "id": "ck_004",
                "claim": "Antibiotics cure all infections",
                "verdict": "partly-true",
                "confidence": 0.75,
                "date": "2024-11-25",
                "source": "Forum"
            }
        ],
        "timestamp": datetime.utcnow().isoformat()
    }

@router.get("/usage")
async def get_api_usage():
    """
    Get API usage statistics
    
    Returns usage data for the API page
    """
    return {
        "api_calls_this_month": 2847,
        "api_calls_limit": 50000,
        "rate_limit": 100,
        "rate_limit_unit": "req/min",
        "average_response_time_ms": 245,
        "uptime_percentage": 99.99,
        "timestamp": datetime.utcnow().isoformat()
    }

