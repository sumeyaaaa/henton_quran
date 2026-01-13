import sys
import os
import hashlib 
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config.supabase_config import supabase, SUPABASE_URL, SUPABASE_KEY
from jose import jwt
from datetime import datetime,timedelta
from model.homepage import StudentCreate, StudentUpdate, StudentResponse, SignInRequest, PaymentRequest, TokenResponse
from fastapi import HTTPException, Depends, status
from supabase import auth 

def signup_student(student_data: StudentCreate):
    
    # Service receives validated StudentCreate object
    # Can access: student_data.email, student_data.full_name, etc.
    return student_data

def signin_student(credentials: SignInRequest):
    """
    Sign in student using Supabase Auth
    Note: Supabase only supports email login, not phone
    """
    # Validate input
    if not credentials.email_or_phone or not credentials.password:
        raise ValueError("Email or phone number and password are required")
    
    try:
        # Check if input is email or phone
        # Simple check: if it contains @, it's an email
        is_email = "@" in credentials.email_or_phone
        
        if is_email:
            # Sign in with email
            response = supabase.auth.sign_in_with_password({
                "email": credentials.email_or_phone,
                "password": credentials.password,
            })
            return response
        else:
            # Phone number login - need to look up email first
            # Option 1: Query your database to find email by phone
            # Option 2: Tell user to use email only
            raise ValueError("Phone number login not supported. Please use your email address.")
            
    except Exception as e:
        # Handle Supabase authentication errors
        error_msg = str(e)
        if "Invalid login credentials" in error_msg or "Email not confirmed" in error_msg:
            raise ValueError("Invalid email or password")
        else:
            raise ValueError(f"Sign in failed: {error_msg}")
   

def update_student(student_id: str, student_data: StudentUpdate):
    return student_data

def get_student(student_id: str) -> StudentResponse:
    # Service returns StudentResponse object
    return StudentResponse(...)