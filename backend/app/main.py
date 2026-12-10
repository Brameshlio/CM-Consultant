"""
CM Consultant Backend - Main Application Entry Point
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import init_db
from app.routers import auth, services, enquiries, appointments, admin, contact


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup safely."""
    init_db()
    yield


app = FastAPI(
    title="CM Consultant API",
    description="Backend API for CM Consultant - Digital Consultancy & Client Management Platform",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://cmconsultant.in",
    "https://admin.cmconsultant.in",
    settings.FRONTEND_URL,
    settings.ADMIN_URL,
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(set(allowed_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(services.router)
app.include_router(enquiries.router)
app.include_router(appointments.router)
app.include_router(admin.router)
app.include_router(contact.router)


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "CM Consultant API"}
