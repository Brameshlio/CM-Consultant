"""
CM Consultant Backend - Database Connection & Schema Management (Raw SQL)
"""
import sqlite3
import os
from pathlib import Path
from app.core.config import settings


def get_db_path() -> str:
    """
    Extract SQLite database file path from DATABASE_URL.
    Always returns an absolute path so that all modules, routers, and scripts
    connect to the exact same canonical database file regardless of working directory.
    """
    url = settings.DATABASE_URL
    if url.startswith("sqlite:///"):
        raw_path = url[len("sqlite:///"):]
    else:
        raw_path = url

    p = Path(raw_path)
    if not p.is_absolute():
        # Resolve relative to the backend directory (root of backend package)
        backend_dir = Path(__file__).resolve().parent.parent.parent
        p = (backend_dir / p).resolve()
    return str(p)


def get_connection() -> sqlite3.Connection:
    """Get a new SQLite connection with row_factory for dict-like access."""
    db_path = get_db_path()
    os.makedirs(os.path.dirname(os.path.abspath(db_path)), exist_ok=True)
    conn = sqlite3.connect(db_path, timeout=30.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA foreign_keys=ON")
    return conn


def get_db():
    """FastAPI dependency that yields a database connection."""
    conn = get_connection()
    try:
        yield conn
    finally:
        conn.close()


# ──────────────────────────────────────────────
# Schema creation
# ──────────────────────────────────────────────

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE,
    phone         TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    business_name TEXT DEFAULT '',
    role          TEXT NOT NULL DEFAULT 'CLIENT' CHECK(role IN ('CLIENT', 'ADMIN')),
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    name              TEXT NOT NULL,
    short_description TEXT NOT NULL DEFAULT '',
    description       TEXT NOT NULL DEFAULT '',
    is_active         INTEGER NOT NULL DEFAULT 1,
    created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enquiries (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER NOT NULL,
    service_id      INTEGER NOT NULL,
    name            TEXT NOT NULL DEFAULT '',
    email           TEXT NOT NULL DEFAULT '',
    phone           TEXT NOT NULL DEFAULT '',
    business_name   TEXT NOT NULL DEFAULT '',
    message         TEXT NOT NULL DEFAULT '',
    preferred_date  TEXT,
    preferred_time  TEXT,
    status          TEXT NOT NULL DEFAULT 'NEW'
                        CHECK(status IN ('NEW','CONTACTED','SCHEDULED','COMPLETED','CLOSED')),
    admin_notes     TEXT DEFAULT '',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE IF NOT EXISTS appointments (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id          INTEGER NOT NULL,
    service_id       INTEGER NOT NULL,
    appointment_date TEXT NOT NULL,
    appointment_time TEXT NOT NULL,
    status           TEXT NOT NULL DEFAULT 'PENDING'
                        CHECK(status IN ('PENDING','CONFIRMED','COMPLETED','CANCELLED')),
    notes            TEXT DEFAULT '',
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE IF NOT EXISTS contact_messages (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    phone      TEXT NOT NULL DEFAULT '',
    message    TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'NEW' CHECK(status IN ('NEW','READ','REPLIED')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
"""

DEFAULT_SERVICES = [
    (
        "Accounts Management",
        "Professional accounts management and bookkeeping services",
        "Comprehensive accounts management services including bookkeeping, financial statement preparation, accounts payable and receivable management, bank reconciliation, and periodic financial reporting tailored to your business needs.",
    ),
    (
        "Cost Management",
        "Strategic cost analysis and optimization for your business",
        "Expert cost management consulting covering cost analysis, budgeting, variance analysis, cost reduction strategies, and profitability improvement to help your business achieve financial efficiency.",
    ),
    (
        "Online Consultancy",
        "Remote business consulting sessions at your convenience",
        "Flexible online consultancy sessions via video conferencing, allowing you to receive expert business advice from anywhere. Covers financial planning, business strategy, compliance, and operational improvement.",
    ),
    (
        "Business Advisory",
        "End-to-end business advisory and strategic guidance",
        "Holistic business advisory services encompassing business planning, regulatory compliance, tax advisory, growth strategy, risk management, and operational efficiency consulting.",
    ),
]


def init_db():
    """
    Initialize the database schema and seed default data safely and idempotently.
    - Preserves existing client and admin data.
    - Avoids unique constraint violations when multiple admins or existing accounts exist.
    - Never overwrites a CLIENT account with an ADMIN role.
    - Executes modifications within a single transaction.
    """
    conn = get_connection()
    try:
        with conn:
            # 1. Ensure all schema tables exist
            conn.executescript(SCHEMA_SQL)

            # 2. Seed default services if table is empty
            count = conn.execute("SELECT COUNT(*) FROM services").fetchone()[0]
            if count == 0:
                for name, short_desc, desc in DEFAULT_SERVICES:
                    conn.execute(
                        "INSERT INTO services (name, short_description, description) VALUES (?, ?, ?)",
                        (name, short_desc, desc),
                    )

            # 3. Handle admin initialization safely and idempotently
            from app.core.security import hash_password
            new_hash = hash_password(settings.ADMIN_PASSWORD)

            # Check if a user with settings.ADMIN_EMAIL already exists
            user_with_admin_email = conn.execute(
                "SELECT id, name, role FROM users WHERE email = ?",
                (settings.ADMIN_EMAIL,),
            ).fetchone()

            if user_with_admin_email:
                if user_with_admin_email["role"] == "ADMIN":
                    # Update credentials for this specific admin account by its unique ID
                    conn.execute(
                        """UPDATE users
                           SET password_hash = ?, name = ?, updated_at = CURRENT_TIMESTAMP
                           WHERE id = ?""",
                        (new_hash, settings.ADMIN_NAME, user_with_admin_email["id"]),
                    )
                else:
                    # An existing CLIENT account holds this email.
                    # Per requirements: never overwrite a client as an admin and handle email conflict safely.
                    existing_admin = conn.execute(
                        "SELECT id FROM users WHERE role = 'ADMIN' ORDER BY id ASC LIMIT 1"
                    ).fetchone()
                    if existing_admin:
                        conn.execute(
                            "UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                            (new_hash, existing_admin["id"]),
                        )
            else:
                # No user has settings.ADMIN_EMAIL.
                # Check if an ADMIN exists with an old/alternate email
                existing_admin = conn.execute(
                    "SELECT id FROM users WHERE role = 'ADMIN' ORDER BY id ASC LIMIT 1"
                ).fetchone()

                if existing_admin:
                    # Update this specific admin row safely
                    conn.execute(
                        """UPDATE users
                           SET email = ?, password_hash = ?, name = ?, updated_at = CURRENT_TIMESTAMP
                           WHERE id = ?""",
                        (settings.ADMIN_EMAIL, new_hash, settings.ADMIN_NAME, existing_admin["id"]),
                    )
                else:
                    # No admin exists in the system; insert new primary admin
                    conn.execute(
                        """INSERT INTO users (name, email, phone, password_hash, business_name, role)
                           VALUES (?, ?, ?, ?, ?, 'ADMIN')""",
                        (
                            settings.ADMIN_NAME,
                            settings.ADMIN_EMAIL,
                            "8970777866",
                            new_hash,
                            "CM Consultant",
                        ),
                    )
    finally:
        conn.close()
