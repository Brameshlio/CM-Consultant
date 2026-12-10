import asyncio
from datetime import date, timedelta
from fastapi.testclient import TestClient
from app.main import app
from app.core.database import init_db

def run_verifications():
    print("=== STARTING CM CONSULTANT PLATFORM VERIFICATIONS ===")

    # Initialize database
    init_db()

    target_date = (date.today() + timedelta(days=7)).isoformat()

    with TestClient(app) as client:
        # 1. Health check
        res = client.get("/api/health")
        assert res.status_code == 200, f"Health check failed: {res.text}"
        print("1. Health Check: PASSED")

        # 2. Public Services List
        res = client.get("/api/services")
        assert res.status_code == 200
        services = res.json()
        assert len(services) >= 4, "Default services not found"
        print(f"2. Services API: PASSED ({len(services)} active services found)")

        # 3. Client Registration
        reg_data = {
            "name": "Ramesh Kumar",
            "email": "ramesh.kumar@example.com",
            "phone": "9876543210",
            "password": "Password123",
            "confirm_password": "Password123",
            "business_name": "Ramesh Enterprises"
        }
        res = client.post("/api/auth/register", json=reg_data)
        assert res.status_code in [201, 400], f"Registration failed: {res.text}"
        print("3. Client Registration: PASSED")

        # 4. Client Login
        res = client.post("/api/auth/login", json={"email": "ramesh.kumar@example.com", "password": "Password123"})
        assert res.status_code == 200
        client_token = res.json()["access_token"]
        client_user = res.json()["user"]
        assert client_user["role"] == "CLIENT"
        print("4. Client Login & JWT Generation: PASSED")

        # 5. Consultancy Admin Login
        res = client.post("/api/auth/login", json={"email": "admin@cmconsultant.in", "password": "Admin@123"})
        assert res.status_code == 200, f"Admin login failed: {res.text}"
        admin_token = res.json()["access_token"]
        admin_user = res.json()["user"]
        assert admin_user["role"] == "ADMIN"
        print("5. Consultancy Admin Authentication: PASSED")

        # Headers
        client_headers = {"Authorization": f"Bearer {client_token}"}
        admin_headers = {"Authorization": f"Bearer {admin_token}"}

        # 6. Role Protection Test: Normal client attempting admin endpoint
        res = client.get("/api/admin/dashboard", headers=client_headers)
        assert res.status_code == 403, "Role protection failed: client accessed admin endpoint"
        print("6. Role-Based Authorization Security: PASSED (Client blocked from Admin Dashboard)")

        # 7. Submit Consultation Enquiry
        enquiry_payload = {
            "name": "Ramesh Kumar",
            "email": "ramesh.kumar@example.com",
            "phone": "9876543210",
            "business_name": "Ramesh Enterprises",
            "service_id": services[0]["id"],
            "preferred_date": target_date,
            "preferred_time": "10:00 AM",
            "message": "We require a comprehensive accounts review and cost management strategy for Q4."
        }
        res = client.post("/api/enquiries", json=enquiry_payload, headers=client_headers)
        assert res.status_code == 201, f"Enquiry submission failed: {res.text}"
        enquiry_id = res.json()["id"]
        assert res.json()["status"] == "NEW"
        print(f"7. Consultation Enquiry Booking: PASSED (Enquiry #{enquiry_id} status=NEW)")

        # 8. Admin Reviews Enquiry
        res = client.get("/api/admin/enquiries", headers=admin_headers)
        assert res.status_code == 200
        enquiries_list = res.json()
        assert any(e["id"] == enquiry_id for e in enquiries_list)
        print("8. Admin Enquiry Listing: PASSED")

        # 9. Admin Updates Enquiry Status
        res = client.put(
            f"/api/admin/enquiries/{enquiry_id}/status",
            json={"status": "CONTACTED", "admin_notes": "Called client. Session scheduled for Nov 15."},
            headers=admin_headers
        )
        assert res.status_code == 200
        assert res.json()["status"] == "CONTACTED"
        print("9. Admin Enquiry Status Update: PASSED (Updated to CONTACTED with notes)")

        # 10. Admin Creates Appointment for Client
        appointment_payload = {
            "user_id": client_user["id"],
            "service_id": services[0]["id"],
            "appointment_date": target_date,
            "appointment_time": "10:00 AM",
            "notes": "Accounts Review Session with Chethan Gowda"
        }
        res = client.post("/api/admin/appointments", json=appointment_payload, headers=admin_headers)
        assert res.status_code == 201, f"Appointment creation failed: {res.text}"
        apt_id = res.json()["id"]
        print(f"10. Appointment Management: PASSED (Appointment #{apt_id} created)")

        # 11. Client Views Appointments
        res = client.get("/api/appointments/my", headers=client_headers)
        assert res.status_code == 200
        apts = res.json()
        assert any(a["id"] == apt_id for a in apts)
        print("11. Client Appointment Tracking: PASSED")

        # 12. Admin Dashboard Metrics
        res = client.get("/api/admin/dashboard", headers=admin_headers)
        assert res.status_code == 200
        dash = res.json()
        assert dash["total_clients"] >= 1
        assert dash["total_enquiries"] >= 1
        print("12. Admin Dashboard Overview: PASSED")

        # 13. Admin Analytics Metrics
        res = client.get("/api/admin/analytics", headers=admin_headers)
        assert res.status_code == 200
        print("13. Business Analytics & Charts API: PASSED")

        # 14. Contact Form Submission
        res = client.post("/api/contact", json={
            "name": "Public Visitor",
            "email": "visitor@example.com",
            "phone": "9123456789",
            "message": "Interested in cost advisory services."
        })
        assert res.status_code == 201
        print("14. Public Contact Form: PASSED")

        print("\nALL 14 CORE WORKFLOW VERIFICATION CHECKS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_verifications()
