"""
CM Consultant - Contact Router
"""
from fastapi import APIRouter, Depends, status
import sqlite3
from app.core.database import get_db
from app.core.security import require_admin
from app.schemas.contact import ContactCreate

router = APIRouter(tags=["Contact"])


@router.post("/api/contact", status_code=status.HTTP_201_CREATED)
def submit_contact(data: ContactCreate, db: sqlite3.Connection = Depends(get_db)):
    """Submit a public contact/enquiry message."""
    db.execute(
        "INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)",
        (data.name, data.email, data.phone, data.message),
    )
    db.commit()
    return {"message": "Your message has been sent successfully. We will get back to you soon."}


@router.get("/api/admin/contacts")
def admin_list_contacts(
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """List contact messages (admin)."""
    rows = db.execute("SELECT * FROM contact_messages ORDER BY created_at DESC").fetchall()
    return [dict(r) for r in rows]
