# CM Consultant
### Online Consultancy Business Website and Client Management Platform

**INSIGHT | ACTION | IMPACT**

CM Consultant is a web-based consultancy platform designed to establish a professional online presence for a consultancy business while providing a secure administrative portal to manage client enquiries and business operations.

The platform consists of a public-facing consultancy website and a private admin portal, supported by a FastAPI backend and an SQLite database.

---

## Project Overview

The application is divided into three main components:

1. **Public Client Website** – Provides information about the consultancy, its services, business expertise, and contact options.
2. **Admin Portal** – A private dashboard for authorized administrators to manage client-related information and consultancy operations.
3. **Backend API** – Handles application logic, authentication, database operations, and communication between the frontend applications and the database.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### Database
- SQLite

### Authentication and Security
- JWT Authentication
- Password Hashing
- Role-based access protection

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Python Virtual Environment

---

## Project Structure

```text
CM-Consultant/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   └── services/
│   │
│   ├── requirements.txt
│   ├── .env.example
│   └── venv/
│
├── frontend/
│   ├── public-client/
│   │   ├── src/
│   │   └── package.json
│   │
│   └── admin-portal/
│       ├── src/
│       └── package.json
│
├── start-project.ps1
├── stop-project.ps1
├── .gitignore
└── README.md
```

*Note: The structure above represents the main application components. The actual implementation may contain additional files and directories.*

---

## Prerequisites

Ensure the following software is installed:

- Python 3.10 or later
- Node.js 18 or later
- npm
- Git

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Brameshlio/CM-Consultant.git
cd CM-Consultant
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the environment variables using `.env.example` as a reference. Create a `.env` file inside the backend directory and configure the required application settings.

Start the backend server:

```bash
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend API:

http://localhost:8000

API Documentation:

http://localhost:8000/docs

### 3. Public Client Setup

Open another terminal:

```bash
cd frontend/public-client
npm install
npm run dev
```

Public website:

http://localhost:5173

### 4. Admin Portal Setup

Open another terminal:

```bash
cd frontend/admin-portal
npm install
npm run dev
```

Admin portal:

http://localhost:5174

Ensure the admin Vite configuration uses port 5174.

---

## Application Access

| Component | Local URL |
|---|---|
| Public Website | http://localhost:5173 |
| Admin Portal | http://localhost:5174 |
| Backend API | http://localhost:8000 |
| Swagger Documentation | http://localhost:8000/docs |
| ReDoc Documentation | http://localhost:8000/redoc |

---

## Native Windows Startup

The project includes PowerShell scripts for running the application services on Windows.

From the project root, open PowerShell and execute:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Start all services:

```powershell
.\start-project.ps1
```

Stop all services:

```powershell
.\stop-project.ps1
```

The startup script checks dependencies, initializes the database, verifies port availability, and launches the backend and both frontend applications in separate PowerShell windows.

---

## Key Features

- Professional public-facing consultancy website.
- Dedicated private administrator portal.
- Separate frontend applications for clients and administrators.
- FastAPI-based backend architecture.
- SQLite database integration.
- Secure administrator authentication.
- REST API communication.
- Independent frontend and backend development.
- Native Windows startup and shutdown scripts.

---

## Security Considerations

- Environment variables and secret keys must be stored in `.env`.
- Never commit `.env` files or credentials to GitHub.
- Use strong administrator passwords.
- Configure production security settings before deployment.
- Restrict administrative functionality to authorized users.

---

## Future Enhancements

- Online client enquiry and appointment management.
- Improved client relationship management.
- Automated email notifications.
- Detailed business analytics and reporting.
- Production deployment and hosting.
- Enhanced administrative reporting capabilities.

---

## Project Information

**Project Name:** CM Consultant – Online Consultancy Business Website and Client Management Platform

**Tagline:** INSIGHT | ACTION | IMPACT

**Development:** Academic Project

**Repository:** https://github.com/Brameshlio/CM-Consultant

---

*CM Consultant aims to provide a professional digital platform for consultancy services while simplifying administrative and client management operations.*