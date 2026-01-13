from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv
import os
import uuid
from supabase import create_client, Client

# Get the backend directory path
backend_dir = Path(__file__).parent
env_path = backend_dir / ".env"

# Load environment variables
load_dotenv(dotenv_path=env_path)

# Initialize Supabase client
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# Validate credentials
if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set in .env file")

# Strip whitespace
SUPABASE_URL = SUPABASE_URL.strip()
SUPABASE_KEY = SUPABASE_KEY.strip()

# Create Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# FastAPI app
app = FastAPI(title="Henton Quran Academy API")

# CORS configuration
# Get allowed origins from environment variable or use defaults
allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "")
if allowed_origins_env:
    # Split comma-separated origins from environment variable
    allowed_origins = [origin.strip() for origin in allowed_origins_env.split(",")]
else:
    # Default origins for development
    allowed_origins = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
    ]

# Add Vercel domains if in production
# Allow all Vercel preview deployments (pattern: *.vercel.app)
vercel_pattern = r"https://.*\.vercel\.app"

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=vercel_pattern,  # Allow all Vercel preview deployments
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== MODELS ====================
class StudentRegister(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    age: Optional[str] = None
    program: str
    plan: str
    billing_cycle: str
    
    model_config = {"extra": "ignore"}  # Ignore extra fields from frontend

class StudentResponse(BaseModel):
    id: str
    full_name: str
    email: str
    phone: str
    age: str
    program: str
    plan: str
    billing_cycle: str
    payment_status: str
    payment_method: str
    progress: str
    attendance: str
    last_class: str
    next_class: str
    enrolled_date: str
    notes: str
    created_at: str

class RegisterResponse(BaseModel):
    message: str
    student: StudentResponse
    user_id: str
    requires_contact_selection: bool = True

class ContactMethodRequest(BaseModel):
    user_id: str
    contact_method: str  # "email", "whatsapp", or "telegram"

class ContactMethodResponse(BaseModel):
    message: str
    success: bool

# ==================== SERVICE LAYER ====================
def register_student_service(student_data: StudentRegister):
    """
    Service function to register a new student
    - Saves student profile in Supabase database
    """
    try:
        # Generate a unique ID for the student
        student_id = str(uuid.uuid4())
        
        # Save student profile in Supabase database table
        student_profile = {
            "user_id": student_id,  # Will work after removing foreign key constraint
            "full_name": student_data.full_name,
            "email": student_data.email,
            "phone": student_data.phone,
            "age": student_data.age or "Not specified",
            "program": student_data.program,
            "plan": student_data.plan,
            "billing_cycle": student_data.billing_cycle,
            "payment_status": "Pending",
            "payment_method": "Not selected",
            "progress": "Not started",
            "attendance": "0%",
            "last_class": "Not attended",
            "next_class": "To be scheduled",
            "enrolled_date": datetime.now().isoformat(),
            "notes": "",
            "created_at": datetime.now().isoformat(),
            "preferred_contact_method": None  # Will be set when they select their contact method
        }
        
        # Insert into Supabase table (assuming table name is 'students')
        profile_response = supabase.table("students").insert(student_profile).execute()
        
        if not profile_response.data:
            # If profile creation fails, we should ideally delete the auth user
            # For now, just raise an error
            raise ValueError("Failed to create student profile")
        
        # Step 3: Prepare response
        student_response_data = {
            "id": student_id,
            "full_name": student_data.full_name,
            "email": student_data.email,
            "phone": student_data.phone,
            "age": student_data.age or "Not specified",
            "program": student_data.program,
            "plan": student_data.plan,
            "billing_cycle": student_data.billing_cycle,
            "payment_status": "Pending",
            "payment_method": "Not selected",
            "progress": "Not started",
            "attendance": "0%",
            "last_class": "Not attended",
            "next_class": "To be scheduled",
            "enrolled_date": datetime.now().isoformat(),
            "notes": "",
            "created_at": datetime.now().isoformat()
        }
        
        return {
            "user_id": student_id,  # Using student_id as user_id for API compatibility
            "student": StudentResponse(**student_response_data)
        }
        
    except Exception as e:
        error_msg = str(e)
        # Handle Supabase specific errors
        if "already exists" in error_msg.lower() or "duplicate" in error_msg.lower():
            raise ValueError("Email already registered")
        else:
            raise ValueError(f"Registration failed: {error_msg}")

# ==================== API ROUTES ====================
@app.get("/")
def read_root():
    return {"message": "Henton Quran Academy API", "version": "1.0.0", "status": "running"}

@app.post("/api/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
async def register_student(student: StudentRegister):
    """
    Register a new student
    - Saves student information in Supabase database
    - Returns response indicating contact method selection is needed
    """
    try:
        result = register_student_service(student)
        return RegisterResponse(
            message="Registration successful! Please choose your preferred contact method.",
            student=result["student"],
            user_id=result["user_id"],
            requires_contact_selection=True
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        # Log the full error for debugging
        import traceback
        print(f"Registration error: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )

@app.post("/api/select-contact-method", response_model=ContactMethodResponse, status_code=status.HTTP_200_OK)
async def select_contact_method(contact_request: ContactMethodRequest):
    """
    Student selects their preferred contact method (Email, WhatsApp, or Telegram)
    """
    try:
        # Validate contact method
        valid_methods = ["email", "whatsapp", "telegram"]
        if contact_request.contact_method.lower() not in valid_methods:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid contact method. Must be one of: {', '.join(valid_methods)}"
            )
        
        # Update student profile with preferred contact method
        try:
            response = supabase.table("students").update({
                "preferred_contact_method": contact_request.contact_method.lower()
            }).eq("user_id", contact_request.user_id).execute()
            
            if not response.data:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Student not found"
                )
        except Exception as e:
            error_msg = str(e)
            # If column doesn't exist, that's okay - we'll just log it
            if "preferred_contact_method" in error_msg.lower() or "column" in error_msg.lower():
                print(f"Note: preferred_contact_method column doesn't exist. Contact method: {contact_request.contact_method}")
                # Still return success since the selection was made
                return ContactMethodResponse(
                    message="We will contact you soon! Jazakallahu Khairan for choosing us and this Quran journey with us!",
                    success=True
                )
            else:
                raise
        
        return ContactMethodResponse(
            message="We will contact you soon! Jazakallahu Khairan for choosing us and this Quran journey with us!",
            success=True
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update contact method: {str(e)}"
        )

@app.get("/api/students", response_model=list[StudentResponse])
async def get_all_students():
    """
    Get all registered students
    """
    try:
        response = supabase.table("students").select("*").execute()
        students = []
        for student_data in response.data:
            students.append(StudentResponse(**student_data))
        return students
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch students: {str(e)}"
        )

@app.get("/api/students/{user_id}", response_model=StudentResponse)
async def get_student(user_id: str):
    """
    Get a specific student by user_id
    """
    try:
        response = supabase.table("students").select("*").eq("user_id", user_id).execute()
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Student not found"
            )
        return StudentResponse(**response.data[0])
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch student: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

