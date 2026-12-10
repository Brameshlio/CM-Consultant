<<<<<<< HEAD
# CM CONSULTANT — Digital Consultancy & Client Management Platform

A high-performance, production-grade monorepo web platform built for **CM Consultant**, an established business consultancy practice based in Mysuru, India, led by Principal Consultant **Chethan Gowda**.

> **Mandatory Architecture:** Built with two completely isolated frontend applications served from separate ports to ensure absolute client privacy and administrative security, backed by a FastAPI REST engine and native SQLite database.

---

## Business Profile
- **Consultant**: Chethan Gowda
- **Business**: CM Consultant
- **Tagline**: INSIGHT | ACTION | IMPACT
- **Services**: Online Consultancy, Accounts Management, Cost Management, Business Advisory
- **Contact Phone**: +91 89707 77866
- **Location**: Mysuru, Karnataka, India
- **Email**: `cmconsultant28.gmail.com`

---

## Architectural Layout

```
CMconsulatnt/
|
|-- backend/                  # Python FastAPI Backend API (Port 8000)
|   |-- app/
|   |   |-- core/             # Configuration, Security (Bcrypt + JWT), Database connection & schema
|   |   |-- routers/          # Auth, Services, Enquiries, Appointments, Admin, Contact
|   |   |-- schemas/          # Pydantic v2 validation schemas
|   |   `-- main.py           # FastAPI ASGI entrypoint, CORS & Lifespan management
|   |-- tests/
|   |   `-- test_platform.py  # 28-point automated pytest test suite
|   |-- venv/                 # Python virtual environment
|   |-- cm_consultant.db      # Canonical SQLite database
|   |-- verify_platform.py    # 14 core workflow verification suite
|   |-- requirements.txt      # Python dependencies
|   `-- .env                  # Backend environment configuration
|
|-- frontend/
|   |-- public-client/        # Public Site & Client Portal (Port 5173)
|   |   |-- src/
|   |   |   |-- components/   # Navbar (zero admin links), Footer, ClientSidebar, StatusBadges
|   |   |   |-- context/      # AuthContext (Client Session Namespace: cm_client_token)
|   |   |   |-- layouts/      # PublicLayout, ClientLayout
|   |   |   |-- pages/        # Home, About, Services, Contact, ClientLogin, ClientRegister,
|   |   |   |                 # ClientDashboard, Booking, ClientEnquiries, ClientAppointments, Profile
|   |   |   |-- services/     # Axios client targeting backend API
|   |   |   `-- types/        # Client TypeScript contracts
|   |   |-- package.json
|   |   `-- vite.config.ts
|   |
|   `-- admin-portal/         # Private Admin Management Portal (Port 5174)
|       |-- src/
|       |   |-- components/   # AdminSidebar, AdminTopBar, StatusBadges
|       |   |-- context/      # AuthContext (Admin Session Namespace: cm_admin_token)
|       |   |-- layouts/      # AdminLayout
|       |   |-- pages/        # AdminLogin, AdminDashboard, EnquiryManagement, ClientManagement,
|       |   |                 # AppointmentManagement, ServiceManagement, Analytics, Settings
|       |   |-- services/     # Axios client targeting backend API
|       |   `-- types/        # Admin TypeScript contracts
|       |-- package.json
|       `-- vite.config.ts
|
|-- scripts/
|   |-- run-tests.ps1         # Full test suite runner (14 workflows + 28 pytest + frontend builds)
|   `-- verify-environment.ps1# Pre-flight environment diagnostics
|
|-- start-project.ps1         # Native Windows single-command startup automation
|-- stop-project.ps1          # Graceful shutdown script for all development processes
|-- PROJECT_RUN_GUIDE.md      # Comprehensive execution, testing, and debugging guide
|-- README.md                 # Project documentation
|-- .env.example              # Environment variable template
`-- .gitignore                # Git ignore specifications
```

---

## Tech Stack & Design System

| Layer | Technology |
| :--- | :--- |
| **Public Design System** | Large editorial typography, `#6C4FF7` primary purple, `#17152A` deep dark purple, `#F7F5FF` soft background, rounded 20px/24px cards, Inter font |
| **Public Frontend** | React 19, Vite, TypeScript, Tailwind CSS, React Router v7, Lucide Icons (Port 5173) |
| **Admin Frontend** | React 19, Vite, TypeScript, Tailwind CSS, React Router v7, Lucide Icons, Chart.js (Port 5174) |
| **Backend Engine** | Python 3.10+, FastAPI, Pydantic v2, Raw SQL (`sqlite3`) |
| **Security Standard** | Bcrypt password hashing (`bcrypt.hashpw` direct), JWT Bearer authentication (`python-jose`), RBAC (`CLIENT` vs `ADMIN`) |
| **Database** | Native SQLite local development database (`backend/cm_consultant.db`) |
| **Environment** | Clean native Windows (zero Docker dependency) |

---

## Key Features

### 1. Public Marketing Site & Client Portal (`frontend/public-client`)
- **Strict Isolation**: Zero references or links to the Admin login or portal.
- **Hero & Services Grid**: Editorial design showcasing Chethan Gowda's core advisory services.
- **Client Auth**: Login & registration for client accounts (`cm_client_token`).
- **Client Dashboard**: Track enquiry statuses (`NEW`, `CONTACTED`, `SCHEDULED`, `COMPLETED`, `CLOSED`).
- **Consultation Booking**: Interactive booking flow with dynamic service selection, date picker, and preferred time slots.
- **Appointments & Profile**: View upcoming and past advisory sessions and manage profile information.

### 2. Private Consultant Admin Portal (`frontend/admin-portal`)
- **Separate Domain Access**: Accessed independently at `http://localhost:5174`.
- **Private Admin Login**: Secure login restricted strictly to authorized administrator (`admin@cmconsultant.in`).
- **Executive Operations Dashboard**: High-level KPIs (Total Clients, Total Enquiries, Pending Enquiries, Upcoming Sessions).
- **Enquiry Management**: Search, filter by status, detail inspector, status update, consultant internal notes.
- **Client Directory**: Profile inspector showing full client history of enquiries and appointments.
- **Appointment Management**: Create new appointments, reschedule date/time, update status (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`).
- **Service Management**: Full CRUD operations + active/inactive status toggle for services catalog.
- **Performance Analytics**: Visual demand distribution, popular services, status breakdown, and monthly trends.
- **Settings**: Manage business details for Chethan Gowda, view active admin session, and inspect platform specifications.

---

## Native Windows Startup & Shutdown

### 1. Start Complete Application (One Command)
From the project root in Windows PowerShell:

```powershell
.\start-project.ps1
```

This automated script:
1. Validates Python, Node.js, and npm installations.
2. Sets up the Python virtual environment and verifies dependencies.
3. Verifies frontend dependencies for both React applications.
4. Checks that required ports (8000, 5173, 5174) are available.
5. Runs safe, idempotent database initialization.
6. Starts FastAPI backend on `http://localhost:8000`.
7. Starts Public Client on `http://localhost:5173`.
8. Starts Admin Portal on `http://localhost:5174`.
9. Opens each service in its own dedicated PowerShell window.

### 2. Stop Application Gracefully
```powershell
.\stop-project.ps1
```

Safely terminates the processes bound to ports 8000, 5173, and 5174. Does not terminate unrelated Python or Node applications and preserves all database records.

---

## Default Credentials

### Administrator Account
- **Portal URL:** [http://localhost:5174](http://localhost:5174)
- **Email:** `admin@cmconsultant.in`
- **Password:** `Admin@123`
- **Role:** `ADMIN`

### Default Client Test Account
- **Portal URL:** [http://localhost:5173](http://localhost:5173)
- **Email:** `ramesh.kumar@example.com`
- **Password:** `Password123`
- **Role:** `CLIENT`

---

## Automated Testing

```powershell
# Run the complete test suite (14 core workflows + 28 pytest cases + builds)
.\scripts\run-tests.ps1

# Run 28-point pytest suite directly (uses isolated test DB)
.\backend\venv\Scripts\pytest.exe backend/tests/test_platform.py -v

# Run 14-core workflow verification directly
.\backend\venv\Scripts\python.exe backend/verify_platform.py
```

For complete architectural details and troubleshooting, see [PROJECT_RUN_GUIDE.md](file:///C:/Users/brame/OneDrive/Desktop/CMconsulatnt/PROJECT_RUN_GUIDE.md).
=======
# CM-Consultant
>>>>>>> 92701a05a71ab23d4eab71a0005f1550a1670403
