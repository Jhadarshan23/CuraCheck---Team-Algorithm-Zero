"""
Health Check Router
System health and status endpoints
"""

from fastapi import APIRouter
from datetime import datetime
import os

router = APIRouter()

@router.get("/health")
async def health_check():
    """
    System health check endpoint
    
    Returns system status and basic metrics
    """
    try:
        # Try to import psutil for system metrics
        try:
            import psutil
            cpu_percent = psutil.cpu_percent(interval=0.1)
            memory = psutil.virtual_memory()
            disk = psutil.disk_usage('/')
            
            system_metrics = {
                "cpu_percent": cpu_percent,
                "memory_percent": memory.percent,
                "memory_available_mb": round(memory.available / (1024 * 1024), 2),
                "disk_percent": disk.percent,
                "disk_free_gb": round(disk.free / (1024 * 1024 * 1024), 2)
            }
        except ImportError:
            # psutil not available, skip system metrics
            system_metrics = {
                "note": "System metrics unavailable (psutil not installed)"
            }
        
        return {
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat(),
            "system": system_metrics,
            "services": {
                "nlp_extractor": "operational",
                "claim_classifier": "operational",
                "fact_checker": "operational",
                "explanation_generator": "operational"
            }
        }
    except Exception as e:
        return {
            "status": "degraded",
            "timestamp": datetime.utcnow().isoformat(),
            "error": str(e)
        }

@router.get("/status")
async def status():
    """
    Simple status endpoint
    """
    return {
        "status": "operational",
        "service": "CuraCheck API",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat()
    }

