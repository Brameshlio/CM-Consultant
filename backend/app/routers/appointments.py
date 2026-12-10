"""
CM Consultant - Appointments Router (Client + Admin)
"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
import sqlite3
from typing import Optional
from app.core.database import get_db
from app.core.security import get_current_user, require_admin
from app.schemas.appointment import AppointmentCreate, AppointmentUpdate

router = APIRouter(tags=["Appointments"])


# ─── Client ───────────────────────────────────────

@router.post("/api/appointments", status_code=status.HTTP_201_CREATED)
def client_create_appointment(
    data: AppointmentCreate,
    current_user: dict = Depends(get_current_user),
    db: sqlite3.Connection = Depends(get_db),
):
    """Book an appointment (authenticated client)."""
    service = db.execute(
        "SELECT id FROM services WHERE id = ? AND is_active = 1", (data.service_id,)
    ).fetchone()
    if not service:
        raise HTTPException(status_code=400, detail="Invalid or inactive service")

    user_id = current_user["id"]
    cursor = db.execute(
        """INSERT INTO appointments (user_id, service_id, appointment_date, appointment_time, status, notes)
           VALUES (?, ?, ?, ?, 'PENDING', ?)""",
        (user_id, data.service_id, data.appointment_date, data.appointment_time, data.notes),
    )
    db.commit()
    row = db.execute(
        """SELECT a.*, s.name as service_name, u.name as client_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           LEFT JOIN users u ON a.user_id = u.id
           WHERE a.id = ?""",
        (cursor.lastrowid,),
    ).fetchone()
    return dict(row)


@router.get("/api/appointments/my")
def my_appointments(
    current_user: dict = Depends(get_current_user),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get current user's appointments."""
    rows = db.execute(
        """SELECT a.*, s.name as service_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           WHERE a.user_id = ?
           ORDER BY a.appointment_date DESC, a.appointment_time DESC""",
        (current_user["id"],),
    ).fetchall()
    return [dict(r) for r in rows]


# ─── Admin ────────────────────────────────────────

@router.get("/api/admin/appointments")
def admin_list_appointments(
    status_filter: Optional[str] = Query(None, alias="status"),
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """List all appointments (admin)."""
    query = """
        SELECT a.*, s.name as service_name, u.name as client_name
        FROM appointments a
        LEFT JOIN services s ON a.service_id = s.id
        LEFT JOIN users u ON a.user_id = u.id
        WHERE 1=1
    """
    params = []
    if status_filter:
        query += " AND a.status = ?"
        params.append(status_filter)

    query += " ORDER BY a.appointment_date DESC, a.appointment_time DESC"
    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]


@router.get("/api/admin/appointments/{appointment_id}")
def admin_get_appointment(
    appointment_id: int,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get a single appointment by ID (admin)."""
    row = db.execute(
        """SELECT a.*, s.name as service_name, u.name as client_name, u.email as client_email, u.phone as client_phone
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           LEFT JOIN users u ON a.user_id = u.id
           WHERE a.id = ?""",
        (appointment_id,),
    ).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return dict(row)


@router.post("/api/admin/appointments", status_code=status.HTTP_201_CREATED)
def admin_create_appointment(
    data: AppointmentCreate,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Create an appointment for a client (admin)."""
    if not data.user_id:
        raise HTTPException(status_code=400, detail="Client user_id is required")

    # Verify user exists
    user = db.execute("SELECT id FROM users WHERE id = ?", (data.user_id,)).fetchone()
    if not user:
        raise HTTPException(status_code=404, detail="Client not found")

    # Verify service exists
    service = db.execute("SELECT id FROM services WHERE id = ?", (data.service_id,)).fetchone()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    cursor = db.execute(
        """INSERT INTO appointments (user_id, service_id, appointment_date, appointment_time, status, notes)
           VALUES (?, ?, ?, ?, 'PENDING', ?)""",
        (data.user_id, data.service_id, data.appointment_date, data.appointment_time, data.notes),
    )
    db.commit()
    row = db.execute(
        """SELECT a.*, s.name as service_name, u.name as client_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           LEFT JOIN users u ON a.user_id = u.id
           WHERE a.id = ?""",
        (cursor.lastrowid,),
    ).fetchone()
    return dict(row)


@router.put("/api/admin/appointments/{appointment_id}")
@router.patch("/api/admin/appointments/{appointment_id}")
def admin_update_appointment(
    appointment_id: int,
    data: AppointmentUpdate,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Update an appointment (admin, supports PUT and PATCH)."""
    existing = db.execute(
        "SELECT * FROM appointments WHERE id = ?", (appointment_id,)
    ).fetchone()
    if not existing:
        raise HTTPException(status_code=404, detail="Appointment not found")

    updates = data.model_dump(exclude_unset=True)
    if not updates:
        return dict(existing)

    set_clauses = []
    values = []
    for key, val in updates.items():
        set_clauses.append(f"{key} = ?")
        values.append(val)
    set_clauses.append("updated_at = CURRENT_TIMESTAMP")
    values.append(appointment_id)

    db.execute(
        f"UPDATE appointments SET {', '.join(set_clauses)} WHERE id = ?", values
    )
    db.commit()
    row = db.execute(
        """SELECT a.*, s.name as service_name, u.name as client_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           LEFT JOIN users u ON a.user_id = u.id
           WHERE a.id = ?""",
        (appointment_id,),
    ).fetchone()
    return dict(row)
