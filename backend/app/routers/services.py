"""
CM Consultant - Services Router (Public + Admin)
"""
from fastapi import APIRouter, Depends, HTTPException, status
import sqlite3
from app.core.database import get_db
from app.core.security import require_admin
from app.schemas.service import ServiceCreate, ServiceUpdate

router = APIRouter(tags=["Services"])


# ─── Public ───────────────────────────────────────

@router.get("/api/services")
def list_services(db: sqlite3.Connection = Depends(get_db)):
    """List all active services (public)."""
    rows = db.execute(
        "SELECT * FROM services WHERE is_active = 1 ORDER BY id"
    ).fetchall()
    return [dict(r) for r in rows]


@router.get("/api/services/{service_id}")
def get_service(service_id: int, db: sqlite3.Connection = Depends(get_db)):
    """Get a single service by ID (public)."""
    row = db.execute("SELECT * FROM services WHERE id = ?", (service_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Service not found")
    return dict(row)


# ─── Admin ────────────────────────────────────────

@router.get("/api/admin/services")
def admin_list_services(
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """List all services including inactive (admin)."""
    rows = db.execute("SELECT * FROM services ORDER BY id").fetchall()
    return [dict(r) for r in rows]


@router.post("/api/admin/services", status_code=status.HTTP_201_CREATED)
def create_service(
    data: ServiceCreate,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Create a new service (admin)."""
    cursor = db.execute(
        """INSERT INTO services (name, short_description, description, is_active)
           VALUES (?, ?, ?, ?)""",
        (data.name, data.short_description, data.description, int(data.is_active)),
    )
    db.commit()
    row = db.execute("SELECT * FROM services WHERE id = ?", (cursor.lastrowid,)).fetchone()
    return dict(row)


@router.put("/api/admin/services/{service_id}")
@router.patch("/api/admin/services/{service_id}")
def update_service(
    service_id: int,
    data: ServiceUpdate,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Update a service (admin)."""
    existing = db.execute("SELECT * FROM services WHERE id = ?", (service_id,)).fetchone()
    if not existing:
        raise HTTPException(status_code=404, detail="Service not found")

    existing_dict = dict(existing)
    updates = data.model_dump(exclude_unset=True)
    if not updates:
        return existing_dict

    set_clauses = []
    values = []
    for key, val in updates.items():
        if key == "is_active":
            val = int(val)
        set_clauses.append(f"{key} = ?")
        values.append(val)
    set_clauses.append("updated_at = CURRENT_TIMESTAMP")
    values.append(service_id)

    db.execute(
        f"UPDATE services SET {', '.join(set_clauses)} WHERE id = ?", values
    )
    db.commit()
    row = db.execute("SELECT * FROM services WHERE id = ?", (service_id,)).fetchone()
    return dict(row)


@router.delete("/api/admin/services/{service_id}")
def delete_service(
    service_id: int,
    admin: dict = Depends(require_admin),
    db: sqlite3.Connection = Depends(get_db),
):
    """Deactivate a service (soft delete, admin)."""
    existing = db.execute("SELECT * FROM services WHERE id = ?", (service_id,)).fetchone()
    if not existing:
        raise HTTPException(status_code=404, detail="Service not found")
    db.execute(
        "UPDATE services SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
        (service_id,),
    )
    db.commit()
    return {"message": "Service deactivated"}
