"""
Authentication Router
Mock authentication endpoints
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from typing import Optional

router = APIRouter()

class LoginRequest(BaseModel):
    """Login request model"""
    email: EmailStr
    password: str

class LoginResponse(BaseModel):
    """Login response model"""
    access_token: str
    token_type: str = "bearer"
    user_id: str
    email: str

class RegisterRequest(BaseModel):
    """Registration request model"""
    email: EmailStr
    password: str
    name: Optional[str] = None

@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """
    Mock login endpoint
    
    In production, this would:
    - Verify credentials against database
    - Generate JWT token
    - Return user information
    """
    # Mock authentication - accept any email/password
    # In production, verify against database
    
    import hashlib
    user_id = hashlib.md5(request.email.encode()).hexdigest()[:8]
    
    # Generate mock token
    token = f"mock_token_{user_id}_{hashlib.md5((request.email + request.password).encode()).hexdigest()[:16]}"
    
    return LoginResponse(
        access_token=token,
        user_id=user_id,
        email=request.email
    )

@router.post("/register", response_model=LoginResponse)
async def register(request: RegisterRequest):
    """
    Mock registration endpoint
    
    In production, this would:
    - Validate email uniqueness
    - Hash password
    - Create user in database
    - Generate JWT token
    """
    # Mock registration
    import hashlib
    user_id = hashlib.md5(request.email.encode()).hexdigest()[:8]
    
    token = f"mock_token_{user_id}_{hashlib.md5((request.email + request.password).encode()).hexdigest()[:16]}"
    
    return LoginResponse(
        access_token=token,
        user_id=user_id,
        email=request.email
    )

@router.get("/me")
async def get_current_user():
    """
    Get current user information
    
    In production, this would:
    - Verify JWT token
    - Return user data from database
    """
    return {
        "user_id": "mock_user_123",
        "email": "user@example.com",
        "name": "Mock User",
        "role": "user"
    }

