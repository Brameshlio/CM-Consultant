"""
CM Consultant - Enquiry Schemas
"""
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from datetime import date
import re


class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    business_name: str = ""
    service_id: int
    preferred_date: str
    preferred_time: str
    message: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Name is required")
        return v.strip()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v):
        cleaned = re.sub(r"[\s\-\(\)\+]", "", v)
        if not re.match(r"^(\+91)?[6-9]\d{9}$", cleaned):
            raise ValueError("Enter a valid Indian phone number")
        return v.strip()

    @field_validator("message")
    @classmethod
    def message_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Message is required")
        return v.strip()

    @field_validator("preferred_date")
    @classmethod
    def validate_date(cls, v):
        from datetime import datetime
        try:
            d = datetime.strptime(v, "%Y-%m-%d").date()
            if d < date.today():
                raise ValueError("Preferred date cannot be in the past")
        except ValueError as e:
            if "does not match" in str(e) or "unconverted" in str(e):
                raise ValueError("Invalid date format. Use YYYY-MM-DD")
            raise
        return v


class EnquiryStatusUpdate(BaseModel):
    status: str
    admin_notes: Optional[str] = None

    @field_validator("status")
    @classmethod
    def validate_status(cls, v):
        allowed = ["NEW", "CONTACTED", "SCHEDULED", "COMPLETED", "CLOSED"]
        if v not in allowed:
            raise ValueError(f"Status must be one of: {', '.join(allowed)}")
        return v


class EnquiryResponse(BaseModel):
    id: int
    user_id: int
    service_id: int
    name: str
    email: str
    phone: str
    business_name: str
    message: str
    preferred_date: Optional[str]
    preferred_time: Optional[str]
    status: str
    admin_notes: Optional[str]
    created_at: str
    updated_at: str
    service_name: Optional[str] = None
    client_name: Optional[str] = None
