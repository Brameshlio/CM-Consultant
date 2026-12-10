"""
CM Consultant - Authentication Router
"""
from fastapi import APIRouter, Depends, HTTPException, status
import sqlite3
from app.core.database import get_db
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)
from app.schemas.auth import RegisterRequest, LoginRequest, TokenResponse

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def user_to_safe_dict(user: dict) -> dict:
    """Return user dict without password_hash."""
    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "phone": user["phone"],
        "business_name": user["business_name"],
        "role": user["role"],
        "created_at": user["created_at"],
    }


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(data: RegisterRequest, db: sqlite3.Connection = Depends(get_db)):
    """Register a new client user."""
    # Check if email already exists
    existing = db.execute(
        "SELECT id FROM users WHERE email = ?", (data.email,)
    ).fetchone()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists",
        )

    hashed = hash_password(data.password)
    cursor = db.execute(
        """INSERT INTO users (name, email, phone, password_hash, business_name, role)
           VALUES (?, ?, ?, ?, ?, ?)""",
        (data.name, data.email, data.phone, hashed, data.business_name, "CLIENT"),
    )
    db.commit()

    user_id = cursor.lastrowid
    user = db.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    user_dict = dict(user)

    token = create_access_token(
        data={"sub": str(user_id), "role": "CLIENT", "email": data.email}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user_to_safe_dict(user_dict),
    }


@router.post("/login")
def login(data: LoginRequest, db: sqlite3.Connection = Depends(get_db)):
    """Login for both client and admin users."""
    user = db.execute(
        "SELECT * FROM users WHERE email = ?", (data.email,)
    ).fetchone()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    user_dict = dict(user)
    if not verify_password(data.password, user_dict["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    token = create_access_token(
        data={
            "sub": str(user_dict["id"]),
            "role": user_dict["role"],
            "email": user_dict["email"],
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user_to_safe_dict(user_dict),
    }


@router.get("/me")
def get_me(current_user: dict = Depends(get_current_user)):
    """Get the current authenticated user."""
    return user_to_safe_dict(current_user)


@router.post("/logout")
def logout(current_user: dict = Depends(get_current_user)):
    """Logout (client-side token removal; stateless JWT)."""
    return {"message": "Logged out successfully"}
