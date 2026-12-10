# Architecture Documentation — CM Consultant Platform

## Overview
The CM Consultant platform is built with a strictly decoupled monorepo architecture, featuring **two separate frontend applications** communicating with a centralized FastAPI backend engine.

```
┌──────────────────────────────────────┐     ┌──────────────────────────────────────┐
│        Public & Client Users         │     │         Chethan Gowda (Admin)        │
└──────────────────┬───────────────────┘     └──────────────────┬───────────────────┘
                   │                                            │
                   │ Port 5173 / cmconsultant.in                │ Port 5174 / admin.cmconsultant.in
┌──────────────────▼───────────────────┐     ┌──────────────────▼───────────────────┐
│     frontend/public-client App       │     │      frontend/admin-portal App       │
│  React 18 + Vite + Oyster HR Theme   │     │  React 18 + Vite + Admin Controls    │
│  - Home, About, Services, Contact    │     │  - Admin Login (/login)               │
│  - Client Login & Register           │     │  - Operational KPI Dashboard          │
│  - Client Dashboard & Booking        │     │  - Enquiry & Client Management        │
│  - Enquiries & Appointment History   │     │  - Appointment & Service Management   │
│  (STRICTLY ZERO ADMIN REFERENCES)    │     │  - Analytics & System Settings        │
└──────────────────┬───────────────────┘     └──────────────────┬───────────────────┘
                   │                                            │
                   │                REST API                    │
                   └───────────────────┬────────────────────────┘
                                       │
                                       │ Port 8000 / api.cmconsultant.in
                   ┌───────────────────▼───────────────────┐
                   │         FastAPI Backend Core          │
                   │  - JWT Bearer Authentication & RBAC   │
                   │  - Input Validation via Pydantic v2   │
                   │  - Direct Bcrypt Password Hashing     │
                   │  - Raw SQL Execution Layer            │
                   └───────────────────┬───────────────────┘
                                       │
                                       │ Raw SQL Queries
                   ┌───────────────────▼───────────────────┐
                   │           Database Storage            │
                   │  SQLite (Dev) / PostgreSQL (Prod)     │
                   └───────────────────────────────────────┘
```

## Security Design
- **Frontend App Separation**: The public web app (`public-client`) does not contain admin routes, admin components, or admin API endpoints, eliminating accidental leak of admin portals.
- **Role Isolation**: `CLIENT` and `ADMIN` roles are strictly enforced in JWT claims (`cm_client_token` vs `cm_admin_token`) and FastAPI backend dependency functions (`require_admin`, `require_client`).
- **No Plaintext Passwords**: All user passwords are hashed using bcrypt before database insertion. Passwords are excluded from API response dictionaries.
- **Parametrized Queries**: Database queries use standard parameterized binding (`?` placeholders) to prevent SQL injection vulnerabilities.
- **CORS Configuration**: CORS explicitly whitelist `http://localhost:5173`, `http://localhost:5174`, `https://cmconsultant.in`, and `https://admin.cmconsultant.in`.
