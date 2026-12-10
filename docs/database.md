# Database Schema Reference — CM Consultant Platform

The application uses Raw SQL execution. Schemas are defined in standard ANSI SQL compatible with both SQLite and PostgreSQL.

## Entity Relationship Diagram

```
users (1) ───< enquiries (N)
users (1) ───< appointments (N)
services (1) ───< enquiries (N)
services (1) ───< appointments (N)
```

## Schema Definitions

### `users`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique ID |
| `name` | TEXT | NOT NULL | Full Name |
| `email` | TEXT | NOT NULL UNIQUE | Unique login email |
| `phone` | TEXT | NOT NULL | Contact phone number |
| `password_hash` | TEXT | NOT NULL | Bcrypt hashed password |
| `business_name` | TEXT | DEFAULT '' | Enterprise / Business Name |
| `role` | TEXT | CHECK IN ('CLIENT', 'ADMIN') | Access role |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record timestamp |

### `services`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique ID |
| `name` | TEXT | NOT NULL | Service title |
| `short_description` | TEXT | NOT NULL | Tagline |
| `description` | TEXT | NOT NULL | Full description |
| `is_active` | INTEGER | DEFAULT 1 | Active flag (1=active, 0=inactive) |

### `enquiries`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique ID |
| `user_id` | INTEGER | FOREIGN KEY -> users(id) | Submitting client |
| `service_id` | INTEGER | FOREIGN KEY -> services(id) | Requested service |
| `message` | TEXT | NOT NULL | Consultation message |
| `preferred_date` | TEXT | YYYY-MM-DD | Preferred session date |
| `preferred_time` | TEXT | Slot string | Preferred session time |
| `status` | TEXT | CHECK IN ('NEW','CONTACTED','SCHEDULED','COMPLETED','CLOSED') | Status |
| `admin_notes` | TEXT | DEFAULT '' | Consultant internal notes |

### `appointments`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique ID |
| `user_id` | INTEGER | FOREIGN KEY -> users(id) | Client |
| `service_id` | INTEGER | FOREIGN KEY -> services(id) | Service |
| `appointment_date` | TEXT | NOT NULL | Session date |
| `appointment_time` | TEXT | NOT NULL | Session time |
| `status` | TEXT | CHECK IN ('PENDING','CONFIRMED','COMPLETED','CANCELLED') | Status |
| `notes` | TEXT | DEFAULT '' | Meeting notes |

### `contact_messages`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique ID |
| `name` | TEXT | NOT NULL | Sender name |
| `email` | TEXT | NOT NULL | Sender email |
| `phone` | TEXT | DEFAULT '' | Phone |
| `message` | TEXT | NOT NULL | Message text |
| `status` | TEXT | CHECK IN ('NEW','READ','REPLIED') | Message status |
