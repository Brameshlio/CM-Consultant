"""
CM Consultant - Admin Router (Dashboard, Analytics, Client Management)
"""
from fastapi import APIRouter, Depends, HTTPException, Query
import sqlite3
from typing import Optional
from app.core.database import get_db
from app.core.security import require_admin

router = APIRouter(prefix="/api/admin", tags=["Admin"])


@router.get("/dashboard")
def admin_dashboard(
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get admin dashboard summary data."""
    total_clients = db.execute(
        "SELECT COUNT(*) FROM users WHERE role = 'CLIENT'"
    ).fetchone()[0]

    total_enquiries = db.execute("SELECT COUNT(*) FROM enquiries").fetchone()[0]

    pending_enquiries = db.execute(
        "SELECT COUNT(*) FROM enquiries WHERE status IN ('NEW', 'CONTACTED')"
    ).fetchone()[0]

    upcoming_appointments = db.execute(
        "SELECT COUNT(*) FROM appointments WHERE status IN ('PENDING', 'CONFIRMED') AND appointment_date >= date('now')"
    ).fetchone()[0]

    # Recent enquiries
    recent_enquiries = db.execute(
        """SELECT e.*, s.name as service_name, u.name as client_name
           FROM enquiries e
           LEFT JOIN services s ON e.service_id = s.id
           LEFT JOIN users u ON e.user_id = u.id
           ORDER BY e.created_at DESC LIMIT 5"""
    ).fetchall()

    # Upcoming appointments
    upcoming = db.execute(
        """SELECT a.*, s.name as service_name, u.name as client_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           LEFT JOIN users u ON a.user_id = u.id
           WHERE a.status IN ('PENDING', 'CONFIRMED') AND a.appointment_date >= date('now')
           ORDER BY a.appointment_date ASC LIMIT 5"""
    ).fetchall()

    return {
        "total_clients": total_clients,
        "total_enquiries": total_enquiries,
        "pending_enquiries": pending_enquiries,
        "upcoming_appointments": upcoming_appointments,
        "recent_enquiries": [dict(r) for r in recent_enquiries],
        "upcoming_appointments_list": [dict(r) for r in upcoming],
    }


@router.get("/analytics")
def admin_analytics(
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get analytics data for charts."""
    # Enquiries by month (last 12 months)
    enquiries_by_month = db.execute(
        """SELECT strftime('%Y-%m', created_at) as month, COUNT(*) as count
           FROM enquiries
           WHERE created_at >= date('now', '-12 months')
           GROUP BY month ORDER BY month"""
    ).fetchall()

    # Appointments by month (last 12 months)
    appointments_by_month = db.execute(
        """SELECT strftime('%Y-%m', appointment_date) as month, COUNT(*) as count
           FROM appointments
           WHERE appointment_date >= date('now', '-12 months')
           GROUP BY month ORDER BY month"""
    ).fetchall()

    # Most requested services
    popular_services = db.execute(
        """SELECT s.name, COUNT(e.id) as count
           FROM enquiries e
           JOIN services s ON e.service_id = s.id
           GROUP BY s.id ORDER BY count DESC LIMIT 5"""
    ).fetchall()

    # Enquiry status breakdown
    enquiry_statuses = db.execute(
        """SELECT status, COUNT(*) as count
           FROM enquiries GROUP BY status"""
    ).fetchall()

    # New clients by month
    clients_by_month = db.execute(
        """SELECT strftime('%Y-%m', created_at) as month, COUNT(*) as count
           FROM users WHERE role = 'CLIENT'
           AND created_at >= date('now', '-12 months')
           GROUP BY month ORDER BY month"""
    ).fetchall()

    return {
        "enquiries_by_month": [dict(r) for r in enquiries_by_month],
        "appointments_by_month": [dict(r) for r in appointments_by_month],
        "popular_services": [dict(r) for r in popular_services],
        "enquiry_statuses": [dict(r) for r in enquiry_statuses],
        "clients_by_month": [dict(r) for r in clients_by_month],
    }


# ─── Client Management ───────────────────────────

@router.get("/clients")
def admin_list_clients(
    search: Optional[str] = None,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """List all clients (admin)."""
    query = """
        SELECT id, name, email, phone, business_name, created_at, updated_at
        FROM users WHERE role = 'CLIENT'
    """
    params = []
    if search:
        query += " AND (name LIKE ? OR email LIKE ? OR phone LIKE ? OR business_name LIKE ?)"
        term = f"%{search}%"
        params.extend([term, term, term, term])

    query += " ORDER BY created_at DESC"
    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]


@router.get("/clients/{client_id}")
def admin_get_client(
    client_id: int,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Get a single client profile with history (admin)."""
    user = db.execute(
        "SELECT id, name, email, phone, business_name, created_at, updated_at FROM users WHERE id = ? AND role = 'CLIENT'",
        (client_id,),
    ).fetchone()
    if not user:
        raise HTTPException(status_code=404, detail="Client not found")

    enquiries = db.execute(
        """SELECT e.*, s.name as service_name
           FROM enquiries e
           LEFT JOIN services s ON e.service_id = s.id
           WHERE e.user_id = ?
           ORDER BY e.created_at DESC""",
        (client_id,),
    ).fetchall()

    appointments = db.execute(
        """SELECT a.*, s.name as service_name
           FROM appointments a
           LEFT JOIN services s ON a.service_id = s.id
           WHERE a.user_id = ?
           ORDER BY a.appointment_date DESC""",
        (client_id,),
    ).fetchall()

    return {
        "client": dict(user),
        "enquiries": [dict(r) for r in enquiries],
        "appointments": [dict(r) for r in appointments],
    }
