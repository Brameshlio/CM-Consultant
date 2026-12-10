"""
CM Consultant - Service Schemas
"""
from pydantic import BaseModel, field_validator
from typing import Optional


class ServiceCreate(BaseModel):
    name: str
    short_description: str = ""
    description: str = ""
    is_active: bool = True

    @field_validator("name")
    @classmethod
    def name_not_empty(cls, v):
        if not v.strip():
            raise ValueError("Service name is required")
        return v.strip()


class ServiceUpdate(BaseModel):
    name: Optional[str] = None
    short_description: Optional[str] = None
    description: Optional[str] = None
    is_active: Optional[bool] = None


class ServiceResponse(BaseModel):
    id: int
    name: str
    short_description: str
    description: str
    is_active: bool
    created_at: str
    updated_at: str
