"""
CM Consultant - Comprehensive Automated Test Suite
Testing all 28 evaluation criteria with an isolated test database.
"""
import os
import sys
from pathlib import Path
from datetime import date, timedelta
import pytest
from fastapi.testclient import TestClient

# Ensure backend package is in sys.path
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.core.config import settings
from app.core.database import get_connection, init_db, get_db_path
from app.main import app

# Target future date for booking validations
FUTURE_DATE = (date.today() + timedelta(days=14)).isoformat()


@pytest.fixture(scope="session", autouse=True)
def setup_isolated_test_db(tmp_path_factory):
    """
    Setup an isolated SQLite test database so real development records are never modified.
    """
    test_db = tmp_path_factory.mktemp("test_db") / "test_cm_consultant.db"
    original_db_url = settings.DATABASE_URL
    settings.DATABASE_URL = f"sqlite:///{test_db}"

    # Initialize the test database
    init_db()

    yield str(test_db)

    # Restore settings
    settings.DATABASE_URL = original_db_url


@pytest.fixture(scope="session")
def client():
    """FastAPI TestClient fixture."""
    with TestClient(app) as test_client:
        yield test_client


# ─── 1. Application Startup ───────────────────────
def test_01_app_startup(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert "CM Consultant API" in data["service"]


# ─── 2. Database Connection ───────────────────────
def test_02_database_connection():
    conn = get_connection()
    try:
        cur = conn.execute("SELECT 1")
        assert cur.fetchone()[0] == 1
    finally:
        conn.close()


# ─── 3. Database Initialization ───────────────────
def test_03_database_initialization():
    conn = get_connection()
    try:
        tables = conn.execute(
            "SELECT name FROM sqlite_master WHERE type='table'"
        ).fetchall()
        table_names = [t[0] for t in tables]
        assert "users" in table_names
        assert "services" in table_names
        assert "enquiries" in table_names
        assert "appointments" in table_names
        assert "contact_messages" in table_names

        # Verify admin was seeded
        admin = conn.execute("SELECT * FROM users WHERE role = 'ADMIN'").fetchone()
        assert admin is not None
        assert admin["email"] == settings.ADMIN_EMAIL
    finally:
        conn.close()


# ─── 4. Repeated Database Initialization ──────────
def test_04_repeated_database_initialization():
    # Calling init_db multiple times must be completely idempotent and not raise IntegrityError
    init_db()
    init_db()
    conn = get_connection()
    try:
        admins = conn.execute("SELECT COUNT(*) FROM users WHERE email = ?", (settings.ADMIN_EMAIL,)).fetchone()[0]
        assert admins == 1, "Admin account was duplicated on repeated initialization"
    finally:
        conn.close()


# ─── 5. Service Listing ───────────────────────────
def test_05_service_listing(client):
    res = client.get("/api/services")
    assert res.status_code == 200
    services = res.json()
    assert len(services) >= 4
    service_names = [s["name"] for s in services]
    assert "Online Consultancy" in service_names
    assert "Accounts Management" in service_names
    assert "Cost Management" in service_names
    assert "Business Advisory" in service_names


# ─── 6. Client Registration ───────────────────────
def test_06_client_registration(client):
    payload = {
        "name": "Ananya Sharma",
        "email": "ananya.sharma@example.com",
        "phone": "9845123456",
        "password": "Password123",
        "confirm_password": "Password123",
        "business_name": "Sharma Advisory Ltd",
    }
    res = client.post("/api/auth/register", json=payload)
    assert res.status_code in [201, 400]
    if res.status_code == 201:
        data = res.json()
        assert "access_token" in data
        assert data["user"]["email"] == "ananya.sharma@example.com"
        assert data["user"]["role"] == "CLIENT"


# ─── 7. Duplicate Registration Prevention ─────────
def test_07_duplicate_registration_prevention(client):
    payload = {
        "name": "Ananya Sharma",
        "email": "ananya.sharma@example.com",
        "phone": "9845123456",
        "password": "Password123",
        "confirm_password": "Password123",
        "business_name": "Sharma Advisory Ltd",
    }
    res = client.post("/api/auth/register", json=payload)
    assert res.status_code == 400
    assert "already exists" in res.json()["detail"].lower()


# ─── 8. Client Login ──────────────────────────────
def test_08_client_login(client):
    res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    assert res.status_code == 200
    data = res.json()
    assert "access_token" in data
    assert data["user"]["role"] == "CLIENT"


# ─── 9. Invalid Login ─────────────────────────────
def test_09_invalid_login(client):
    # Wrong password
    res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "WrongPassword!"})
    assert res.status_code == 401

    # Nonexistent email
    res2 = client.post("/api/auth/login", json={"email": "unknown@example.com", "password": "Password123"})
    assert res2.status_code == 401


# ─── 10. Admin Login ──────────────────────────────
def test_10_admin_login(client):
    res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    assert res.status_code == 200
    data = res.json()
    assert "access_token" in data
    assert data["user"]["role"] == "ADMIN"


# ─── 11. Invalid Admin Login ──────────────────────
def test_11_invalid_admin_login(client):
    res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": "IncorrectPassword!"})
    assert res.status_code == 401


# ─── 12. Client Authorization ─────────────────────
def test_12_client_authorization(client):
    # Log in as client
    client_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    client_token = client_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {client_token}"}

    # Access client protected endpoint
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200
    assert me_res.json()["email"] == "ananya.sharma@example.com"

    # Client attempting admin-only endpoint must be forbidden (403)
    admin_res = client.get("/api/admin/dashboard", headers=headers)
    assert admin_res.status_code == 403


# ─── 13. Admin Authorization ──────────────────────
def test_13_admin_authorization(client):
    admin_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    admin_token = admin_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {admin_token}"}

    # Admin accessing admin dashboard
    dash_res = client.get("/api/admin/dashboard", headers=headers)
    assert dash_res.status_code == 200
    data = dash_res.json()
    assert "total_clients" in data
    assert "total_enquiries" in data


# ─── 14. Enquiry Submission ───────────────────────
def test_14_enquiry_submission(client):
    client_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    client_token = client_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {client_token}"}

    services = client.get("/api/services").json()
    service_id = services[0]["id"]

    payload = {
        "name": "Ananya Sharma",
        "email": "ananya.sharma@example.com",
        "phone": "9845123456",
        "business_name": "Sharma Advisory Ltd",
        "service_id": service_id,
        "preferred_date": FUTURE_DATE,
        "preferred_time": "11:00 AM",
        "message": "Strategic cost planning enquiry for the upcoming financial year.",
    }
    res = client.post("/api/enquiries", json=payload, headers=headers)
    assert res.status_code == 201
    enquiry = res.json()
    assert enquiry["status"] == "NEW"
    assert enquiry["service_id"] == service_id


# ─── 15. Enquiry Listing ──────────────────────────
def test_15_enquiry_listing(client):
    # Client my-enquiries
    c_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    c_token = c_res.json()["access_token"]
    my_enq = client.get("/api/enquiries/my", headers={"Authorization": f"Bearer {c_token}"})
    assert my_enq.status_code == 200
    assert len(my_enq.json()) >= 1

    # Admin enquiries list
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    all_enq = client.get("/api/admin/enquiries", headers={"Authorization": f"Bearer {a_token}"})
    assert all_enq.status_code == 200
    assert len(all_enq.json()) >= 1


# ─── 16. Enquiry Status Update ────────────────────
def test_16_enquiry_status_update(client):
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}

    enquiries = client.get("/api/admin/enquiries", headers=headers).json()
    enquiry_id = enquiries[0]["id"]

    # Test PUT status update
    res = client.put(
        f"/api/admin/enquiries/{enquiry_id}/status",
        json={"status": "CONTACTED", "admin_notes": "Initial contact completed; meeting arranged."},
        headers=headers,
    )
    assert res.status_code == 200
    assert res.json()["status"] == "CONTACTED"
    assert "Initial contact" in res.json()["admin_notes"]

    # Test PATCH status update
    patch_res = client.patch(
        f"/api/admin/enquiries/{enquiry_id}",
        json={"status": "SCHEDULED", "admin_notes": "Session confirmed for next week."},
        headers=headers,
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["status"] == "SCHEDULED"


# ─── 17. Appointment Creation ─────────────────────
def test_17_appointment_creation(client):
    # 17a. Client appointment booking via POST /api/appointments
    c_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    c_token = c_res.json()["access_token"]
    c_headers = {"Authorization": f"Bearer {c_token}"}

    services = client.get("/api/services").json()
    service_id = services[0]["id"]

    apt_payload = {
        "service_id": service_id,
        "appointment_date": FUTURE_DATE,
        "appointment_time": "02:00 PM",
        "notes": "Direct client booking for quarterly advisory.",
    }
    res_client_apt = client.post("/api/appointments", json=apt_payload, headers=c_headers)
    assert res_client_apt.status_code == 201
    assert res_client_apt.json()["status"] == "PENDING"

    # 17b. Admin appointment creation via POST /api/admin/appointments
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    a_headers = {"Authorization": f"Bearer {a_token}"}

    client_id = c_res.json()["user"]["id"]
    admin_apt_payload = {
        "user_id": client_id,
        "service_id": service_id,
        "appointment_date": FUTURE_DATE,
        "appointment_time": "04:00 PM",
        "notes": "Created by administrator Chethan Gowda.",
    }
    res_admin_apt = client.post("/api/admin/appointments", json=admin_apt_payload, headers=a_headers)
    assert res_admin_apt.status_code == 201
    assert res_admin_apt.json()["notes"] == "Created by administrator Chethan Gowda."


# ─── 18. Appointment Tracking ─────────────────────
def test_18_appointment_tracking(client):
    c_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    c_token = c_res.json()["access_token"]
    res = client.get("/api/appointments/my", headers={"Authorization": f"Bearer {c_token}"})
    assert res.status_code == 200
    appointments = res.json()
    assert len(appointments) >= 2


# ─── 19. Admin Appointment Management ─────────────
def test_19_admin_appointment_management(client):
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}

    apts = client.get("/api/admin/appointments", headers=headers).json()
    apt_id = apts[0]["id"]

    # Update appointment status to CONFIRMED
    update_res = client.put(
        f"/api/admin/appointments/{apt_id}",
        json={"status": "CONFIRMED", "notes": "Confirmed on schedule."},
        headers=headers,
    )
    assert update_res.status_code == 200
    assert update_res.json()["status"] == "CONFIRMED"

    # Test PATCH alias
    patch_res = client.patch(
        f"/api/admin/appointments/{apt_id}",
        json={"notes": "Confirmed and reminder sent."},
        headers=headers,
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["notes"] == "Confirmed and reminder sent."


# ─── 20. Service Management ───────────────────────
def test_20_service_management(client):
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}

    # Create new service
    new_service = {
        "name": "Tax Planning & Audit Strategy",
        "short_description": "Proactive tax compliance and structural planning.",
        "description": "Comprehensive tax management for medium and growth-stage enterprises in India.",
        "is_active": True,
    }
    create_res = client.post("/api/admin/services", json=new_service, headers=headers)
    assert create_res.status_code == 201
    service_id = create_res.json()["id"]

    # Update service
    update_res = client.put(
        f"/api/admin/services/{service_id}",
        json={"short_description": "Updated tax planning description."},
        headers=headers,
    )
    assert update_res.status_code == 200
    assert update_res.json()["short_description"] == "Updated tax planning description."

    # Deactivate service
    delete_res = client.delete(f"/api/admin/services/{service_id}", headers=headers)
    assert delete_res.status_code == 200

    # Verify not in public active list
    pub_services = client.get("/api/services").json()
    assert not any(s["id"] == service_id for s in pub_services)


# ─── 21. Contact Form Submission ──────────────────
def test_21_contact_form_submission(client):
    payload = {
        "name": "Rohan Verma",
        "email": "rohan@example.com",
        "phone": "9876543210",
        "message": "Interested in cost restructuring consultancy for manufacturing unit.",
    }
    res = client.post("/api/contact", json=payload)
    assert res.status_code == 201
    assert "successfully" in res.json()["message"].lower()


# ─── 22. Dashboard Statistics ─────────────────────
def test_22_dashboard_statistics(client):
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}

    res = client.get("/api/admin/dashboard", headers=headers)
    assert res.status_code == 200
    data = res.json()
    assert data["total_clients"] >= 1
    assert data["total_enquiries"] >= 1
    assert "recent_enquiries" in data
    assert "upcoming_appointments_list" in data


# ─── 23. Analytics ────────────────────────────────
def test_23_analytics(client):
    a_res = client.post("/api/auth/login", json={"email": settings.ADMIN_EMAIL, "password": settings.ADMIN_PASSWORD})
    a_token = a_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}

    res = client.get("/api/admin/analytics", headers=headers)
    assert res.status_code == 200
    data = res.json()
    assert "enquiries_by_month" in data
    assert "appointments_by_month" in data
    assert "popular_services" in data
    assert "enquiry_statuses" in data
    assert "clients_by_month" in data


# ─── 24. Client Frontend Build Verification ───────
def test_24_client_frontend_build():
    dist_html = BACKEND_DIR.parent / "frontend" / "public-client" / "dist" / "index.html"
    assert dist_html.exists(), "public-client build artifact dist/index.html is missing"
    assert dist_html.stat().st_size > 0


# ─── 25. Admin Frontend Build Verification ────────
def test_25_admin_frontend_build():
    dist_html = BACKEND_DIR.parent / "frontend" / "admin-portal" / "dist" / "index.html"
    assert dist_html.exists(), "admin-portal build artifact dist/index.html is missing"
    assert dist_html.stat().st_size > 0


# ─── 26. API Integration ──────────────────────────
def test_26_api_integration(client):
    # Verify openapi.json and docs are available
    res_docs = client.get("/docs")
    assert res_docs.status_code == 200

    res_openapi = client.get("/openapi.json")
    assert res_openapi.status_code == 200
    schema = res_openapi.json()
    assert "paths" in schema
    assert "/api/auth/login" in schema["paths"]
    assert "/api/services" in schema["paths"]
    assert "/api/enquiries" in schema["paths"]
    assert "/api/appointments" in schema["paths"]
    assert "/api/admin/dashboard" in schema["paths"]


# ─── 27. Database Persistence After Restart ───────
def test_27_database_persistence_after_restart():
    # Simulate application restart: reconnect fresh to the isolated test database
    db_path = get_db_path()
    assert os.path.exists(db_path)

    conn = get_connection()
    try:
        # Check that user created in test_06 still exists
        user = conn.execute("SELECT * FROM users WHERE email = 'ananya.sharma@example.com'").fetchone()
        assert user is not None, "Client user was not persisted across sessions"

        # Check that enquiries exist
        enquiries_count = conn.execute("SELECT COUNT(*) FROM enquiries").fetchone()[0]
        assert enquiries_count >= 1, "Enquiries were not persisted across sessions"

        # Check that appointments exist
        appointments_count = conn.execute("SELECT COUNT(*) FROM appointments").fetchone()[0]
        assert appointments_count >= 1, "Appointments were not persisted across sessions"
    finally:
        conn.close()


# ─── 28. Logout and Session Handling ──────────────
def test_28_logout_and_session_handling(client):
    # Log in
    c_res = client.post("/api/auth/login", json={"email": "ananya.sharma@example.com", "password": "Password123"})
    token = c_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Verify active session
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200

    # Logout
    logout_res = client.post("/api/auth/logout", headers=headers)
    assert logout_res.status_code == 200
    assert "successfully" in logout_res.json()["message"].lower()

    # Client without token is rejected
    unauthed = client.get("/api/enquiries/my")
    assert unauthed.status_code in [401, 403]
