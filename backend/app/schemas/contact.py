"""
CM Consultant - Contact Message Schemas
"""
from pydantic import BaseModel, EmailStr, field_validator
import re


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    message: str

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Name is required")
        return v.strip()

    @field_validator("message")
    @classmethod
    def message_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Message is required")
        return v.strip()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v):
        if v.strip():
            cleaned = re.sub(r"[\s\-\(\)\+]", "", v)
            if not re.match(r"^(\+91)?[6-9]\d{9}$", cleaned):
                raise ValueError("Enter a valid Indian phone number")
        return v.strip()
