from pydantic import BaseModel, EmailStr
from typing import Optional


class StudentCreate(BaseModel):
    
        email: EmailStr
        full_name: str
        password: str
        phone_number : str
        age: Optional[int] = None
        program: str
        plan: str
        billing_cycle: str
        payment_status: Optional[str] = None
        payment_method: str

class StudentUpdate(BaseModel):

        email: Optional[EmailStr] = None
        full_name: Optional[str] = None
        password: Optional[str] = None
        phone_number: Optional[str] =None
        age: Optional[int] = None
        program: Optional[str] =None
        plan: Optional[str] = None
        billing_cycle: Optional[str] = None
        payment_status: Optional[str] = None
        payment_method: Optional [str] = None
        progress: Optional[str] = None
        attendance: Optional[str] = None
        last_class: Optional[str] = None
        next_class: Optional[str] = None
        notes: Optional[str] = None

class StudentResponse(BaseModel):
    id: str
    full_name: str
    email: str
    phone_number: str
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
    last_page: str

class SignInRequest(BaseModel):
    email_or_phone: str
    password: str

class PaymentRequest(BaseModel):
    student_id: str
    payment_method: str
    amount: float

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    student: StudentResponse
    
