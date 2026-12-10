"""
CM Consultant - Enquiries Router (Client + Admin)
"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
import sqlite3
from typing import Optional
from app.core.database import get_db
from app.core.security import get_current_user, require_admin, require_client
from app.schemas.enquiry import EnquiryCreate, EnquiryStatusUpdate

router = APIRouter(tags=["Enquiries"])


# ─── Client ───────────────────────────────────────

@router.post("/api/enquiries", status_code=status.HTTP_201_CREATED)
def create_enquiry(
    data: EnquiryCreate,
    current_user: dict = Depends(get_current_user),
    db: sqlite3.Connection = Depends(get_db),
):
    """Submit a consultation enquiry (authenticated user)."""
    # Verify service exists
    service = db.execute(
        "SELECT id FROM services WHERE id = ? AND is_active = 1", (data.service_id,)
    ).fetchone()
    if not service:
        raise HTTPException(status_code=400, detail="Invalid or inactive service")

    cursor = db.execute(
        """INSERT INTO enquiries
           (user_id, service_id, name, email, phone, business_name, message, preferred_date, preferred_time, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW')""",
        (
            current_user["id"],
            data.service_id,
            data.name,
            data.email,
            data.phone,
            data.business_name,
            data.message,
            data.preferred_date,
            data.preferred_time,
        ),
    )
    db.commit()
    row = db.execute("SELECT * FROM enquiries WHERE id = ?", (cursor.lastrowid,)).fetchone()
    return dict(row)


@router.get("/api/enquiries/my")
def my_enquiries(
    current_user: dict = Depends(get_current_user),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get current user's enquiries."""
    rows = db.execute(
        """SELECT e.*, s.name as service_name
           FROM enquiries e
           LEFT JOIN services s ON e.service_id = s.id
           WHERE e.user_id = ?
           ORDER BY e.created_at DESC""",
        (current_user["id"],),
    ).fetchall()
    return [dict(r) for r in rows]


# ─── Admin ────────────────────────────────────────

@router.get("/api/admin/enquiries")
def admin_list_enquiries(
    status_filter: Optional[str] = Query(None, alias="status"),
    service_id: Optional[int] = None,
    search: Optional[str] = None,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """List all enquiries with optional filters (admin)."""
    query = """
        SELECT e.*, s.name as service_name, u.name as client_name
        FROM enquiries e
        LEFT JOIN services s ON e.service_id = s.id
        LEFT JOIN users u ON e.user_id = u.id
        WHERE 1=1
    """
    params = []

    if status_filter:
        query += " AND e.status = ?"
        params.append(status_filter)
    if service_id:
        query += " AND e.service_id = ?"
        params.append(service_id)
    if search:
        query += " AND (e.name LIKE ? OR e.email LIKE ? OR e.message LIKE ? OR u.name LIKE ?)"
        search_term = f"%{search}%"
        params.extend([search_term, search_term, search_term, search_term])

    query += " ORDER BY e.created_at DESC"
    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]


@router.get("/api/admin/enquiries/{enquiry_id}")
def admin_get_enquiry(
    enquiry_id: int,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get a single enquiry with details (admin)."""
    row = db.execute(
        """SELECT e.*, s.name as service_name, u.name as client_name, u.email as client_email, u.phone as client_phone
           FROM enquiries e
           LEFT JOIN services s ON e.service_id = s.id
           LEFT JOIN users u ON e.user_id = u.id
           WHERE e.id = ?""",
        (enquiry_id,),
    ).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return dict(row)


@router.put("/api/admin/enquiries/{enquiry_id}/status")
@router.put("/api/admin/enquiries/{enquiry_id}")
@router.patch("/api/admin/enquiries/{enquiry_id}")
def update_enquiry_status(
    enquiry_id: int,
    data: EnquiryStatusUpdate,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Update enquiry status and notes (admin, supports PUT and PATCH)."""
    existing = db.execute("SELECT * FROM enquiries WHERE id = ?", (enquiry_id,)).fetchone()
    if not existing:
        raise HTTPException(status_code=404, detail="Enquiry not found")

    update_parts = ["status = ?", "updated_at = CURRENT_TIMESTAMP"]
    params = [data.status]

    if data.admin_notes is not None:
        update_parts.append("admin_notes = ?")
        params.append(data.admin_notes)

    params.append(enquiry_id)
    db.execute(
        f"UPDATE enquiries SET {', '.join(update_parts)} WHERE id = ?", params
    )
    db.commit()

    row = db.execute(
        """SELECT e.*, s.name as service_name, u.name as client_name
           FROM enquiries e
           LEFT JOIN services s ON e.service_id = s.id
           LEFT JOIN users u ON e.user_id = u.id
           WHERE e.id = ?""",
        (enquiry_id,),
    ).fetchone()
    return dict(row)
