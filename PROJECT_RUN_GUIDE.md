# CM CONSULTANT — PROJECT RUN GUIDE

Comprehensive guide for native Windows development, evaluation, execution, and testing of **CM Consultant**.

---

## 1. Project Overview & Architecture

**CM Consultant** is an enterprise-grade digital consultancy and client management SaaS platform for Chethan Gowda's advisory practice in Mysuru, India.

The platform is built as a clean, native Windows monorepo featuring two completely isolated React frontend applications and a high-performance Python FastAPI backend:

```
PROJECT ROOT
|
|-- backend/
|   |-- app/
|   |   |-- core/             # Database connection, settings, security (bcrypt + JWT)
|   |   |-- routers/          # Auth, Services, Enquiries, Appointments, Admin, Contact
|   |   |-- schemas/          # Pydantic validation schemas
|   |   `-- main.py           # FastAPI ASGI entrypoint, CORS & lifespan
|   |-- tests/
|   |   `-- test_platform.py  # 28-point automated pytest suite
|   |-- venv/                 # Python virtual environment
|   |-- cm_consultant.db      # SQLite canonical local database
|   |-- verify_platform.py    # 14 core workflow verification test suite
|   |-- requirements.txt      # Python dependencies
|   `-- .env                  # Backend environment configuration
|
|-- frontend/
|   |-- public-client/        # Port 5173: Marketing site & client portal
|   |   |-- src/
|   |   |-- package.json
|   |   `-- vite.config.ts
|   |
|   `-- admin-portal/         # Port 5174: Private consultant admin portal
|       |-- src/
|       |-- package.json
|       `-- vite.config.ts
|
|-- scripts/
|   |-- run-tests.ps1         # Automated test runner (both suites + builds)
|   `-- verify-environment.ps1# Pre-flight environment diagnostics
|
|-- start-project.ps1         # One-click native Windows startup script
|-- stop-project.ps1          # Graceful shutdown script for all 3 services
|-- PROJECT_RUN_GUIDE.md      # This guide
|-- README.md                 # Project documentation
|-- .env.example              # Environment template
`-- .gitignore                # Git ignore specifications
```

---

## 2. Required Local Service URLs

| Service | Port | Local URL | Description |
| :--- | :--- | :--- | :--- |
| **Public Website** | 5173 | [http://localhost:5173](http://localhost:5173) | Marketing landing page, service catalog, client auth, appointment & enquiry booking |
| **Admin Portal** | 5174 | [http://localhost:5174](http://localhost:5174) | Private executive portal, client directory, appointments & enquiries manager |
| **Backend API** | 8000 | [http://localhost:8000](http://localhost:8000) | FastAPI REST backend engine |
| **Swagger UI** | 8000 | [http://localhost:8000/docs](http://localhost:8000/docs) | Interactive API documentation |
| **ReDoc UI** | 8000 | [http://localhost:8000/redoc](http://localhost:8000/redoc) | Alternative OpenAPI documentation |

---

## 3. Prerequisites

- **Operating System:** Windows 10 or Windows 11 (64-bit)
- **PowerShell:** PowerShell 5.1+ or PowerShell 7+
- **Python:** Python 3.10, 3.11, 3.12, or 3.13 installed and added to PATH
- **Node.js:** Node.js 18.x or 20.x+ installed and added to PATH
- **npm:** npm 9.x+ or 10.x+
- **Docker:** **NOT REQUIRED**. All Docker dependencies and containers have been completely removed.
- **Database Server:** **NOT REQUIRED**. SQLite is used natively for local development.

---

## 4. Quick Start (Automated Native Windows Execution)

From the project root in Windows PowerShell, execute:

```powershell
.\start-project.ps1
```

### What `start-project.ps1` does automatically:
1. Verifies Python 3.10+ installation.
2. Verifies Node.js and npm installations.
3. Checks/creates the backend virtual environment in `backend/venv`.
4. Validates and installs any missing Python packages from `backend/requirements.txt`.
5. Validates and installs missing npm dependencies for both `public-client` and `admin-portal`.
6. Checks port availability (8000, 5173, 5174) and offers auto-clearing if occupied.
7. Executes safe, transactional database initialization (`init_db()`).
8. Launches the **FastAPI backend** on port 8000 in a dedicated PowerShell window.
9. Launches the **Public Client** on port 5173 in a dedicated PowerShell window.
10. Launches the **Admin Portal** on port 5174 in a dedicated PowerShell window.
11. Records process IDs to `.running_services.json` for reliable cleanup.

---

## 5. Graceful Shutdown

To terminate only the services started by this project without killing unrelated processes:

```powershell
.\stop-project.ps1
```

The script locates the processes bound to ports 8000, 5173, and 5174, stops them safely, and removes `.running_services.json`. **No database files or source code are deleted.**

---

## 6. Default Credentials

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

New client accounts can also be created dynamically via the Public Registration page at `http://localhost:5173/register`.

---

## 7. Automated Testing & Verification

### Running All Automated Tests
To run both the 14-core workflow verification suite and the full 28-point pytest suite, as well as frontend production builds:

```powershell
.\scripts\run-tests.ps1
```

### Running Pytest Directly
To run the isolated 28-point pytest suite:

```powershell
.\backend\venv\Scripts\pytest.exe backend/tests/test_platform.py -v
```

### Running the 14-Point Core Workflow Verification
```powershell
.\backend\venv\Scripts\python.exe backend/verify_platform.py
```

### Building Frontends Individually
```powershell
# Public Client
npm --prefix frontend/public-client run build

# Admin Portal
npm --prefix frontend/admin-portal run build
```

---

## 8. Database Architecture & Repair Details

### Canonical Database Path
The SQLite database file is located at:
`C:\Users\brame\OneDrive\Desktop\CMconsulatnt\backend\cm_consultant.db`

`backend/app/core/database.py` defines `get_db_path()` which automatically resolves relative paths against the `backend/` directory root. As a result, whether commands are executed from the project root, inside `backend/`, or from an external evaluation script, all processes connect to the exact same canonical database file.

### Admin Initialization Conflict Repair
**Root cause of `UNIQUE constraint failed: users.email`:**
The previous initialization code queried `SELECT id FROM users WHERE role = 'ADMIN'` and executed:
```sql
UPDATE users SET email = ?, password_hash = ? WHERE role = 'ADMIN'
```
Because the existing database contained multiple administrative accounts (User 1 `admin@cmconsultant.in` and User 5 `chethan@cmconsultant.in`), this statement attempted to assign the identical email to both rows simultaneously, immediately violating SQLite's unique email constraint.

**Permanent Architectural Fix:**
- The updated initialization logic in `backend/app/core/database.py` targets accounts by exact primary key (`WHERE id = ?`).
- Checks if a user already exists with `settings.ADMIN_EMAIL`:
  - If that user is already an ADMIN, updates credentials safely by `id`.
  - If that user is a CLIENT, preserves the client without overwriting their role or data, and safely updates the separate admin record.
- If no user has `settings.ADMIN_EMAIL`, it updates only the single primary admin account by its unique `id`, or creates a new admin if none exists.
- The entire routine is wrapped in a Python transaction (`with conn:`) and is completely idempotent on repeated executions.

---

## 9. Troubleshooting & Common Issues

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| **Port 8000, 5173, or 5174 occupied** | Previous process left running | Run `.\stop-project.ps1` from the project root |
| **Virtualenv cannot activate due to ExecutionPolicy** | Windows PowerShell script policy | Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` |
| **`python` command not recognized** | Python not added to PATH | Install Python 3.10+ with "Add python.exe to PATH" checked |
| **ModuleNotFoundError in backend** | Running outside venv | Always use `.\backend\venv\Scripts\python.exe` or run `.\start-project.ps1` |
