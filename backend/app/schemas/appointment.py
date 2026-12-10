"""
CM Consultant - Appointment Schemas
"""
from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import date


class AppointmentCreate(BaseModel):
    user_id: Optional[int] = None
    service_id: int
    appointment_date: str
    appointment_time: str
    notes: str = ""

    @field_validator("appointment_date")
    @classmethod
    def validate_date(cls, v):
        from datetime import datetime
        try:
            d = datetime.strptime(v, "%Y-%m-%d").date()
            if d < date.today():
                raise ValueError("Appointment date cannot be in the past")
        except ValueError as e:
            if "does not match" in str(e) or "unconverted" in str(e):
                raise ValueError("Invalid date format. Use YYYY-MM-DD")
            raise
        return v


class AppointmentUpdate(BaseModel):
    service_id: Optional[int] = None
    appointment_date: Optional[str] = None
    appointment_time: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None

    @field_validator("status")
    @classmethod
    def validate_status(cls, v):
        if v is not None:
            allowed = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]
            if v not in allowed:
                raise ValueError(f"Status must be one of: {', '.join(allowed)}")
        return v


class AppointmentResponse(BaseModel):
    id: int
    user_id: int
    service_id: int
    appointment_date: str
    appointment_time: str
    status: str
    notes: Optional[str]
    created_at: str
    updated_at: str
    service_name: Optional[str] = None
    client_name: Optional[str] = None
