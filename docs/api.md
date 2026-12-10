# API Reference — CM Consultant Backend

All endpoints are prefixed with `/api`. Protected endpoints require a valid JWT Bearer token in the `Authorization` header.

## Authentication
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | None | Register new client account |
| POST | `/api/auth/login` | None | Login (Client or Admin) & receive JWT token |
| GET | `/api/auth/me` | Bearer | Get current user profile |
| POST | `/api/auth/logout` | Bearer | Stateless session end |

## Services
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/services` | None | Public catalog of active services |
| GET | `/api/services/{id}` | None | Get single service detail |
| GET | `/api/admin/services` | Admin | List all services (active & inactive) |
| POST | `/api/admin/services` | Admin | Create new service offering |
| PUT / PATCH | `/api/admin/services/{id}` | Admin | Update service details |
| DELETE | `/api/admin/services/{id}` | Admin | Soft-deactivate service |

## Enquiries
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/enquiries` | Client | Submit consultation enquiry |
| GET | `/api/enquiries/my` | Client | List client's submitted enquiries |
| GET | `/api/admin/enquiries` | Admin | List all enquiries (supports search & filter) |
| GET | `/api/admin/enquiries/{id}` | Admin | Get detailed enquiry view |
| PUT / PATCH | `/api/admin/enquiries/{id}` | Admin | Update status & admin notes |
| PUT | `/api/admin/enquiries/{id}/status` | Admin | Update status & admin notes |

## Appointments
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/appointments` | Client | Book an appointment directly |
| GET | `/api/appointments/my` | Client | Get client's upcoming & past sessions |
| GET | `/api/admin/appointments` | Admin | List all appointments |
| GET | `/api/admin/appointments/{id}` | Admin | Get single appointment details |
| POST | `/api/admin/appointments` | Admin | Create appointment for client |
| PUT / PATCH | `/api/admin/appointments/{id}` | Admin | Update appointment date/status/notes |

## Admin Management, Analytics & Contact
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/admin/dashboard` | Admin | Dashboard summary counts & lists |
| GET | `/api/admin/analytics` | Admin | Chart metrics (monthly trends, popular services) |
| GET | `/api/admin/clients` | Admin | List registered clients |
| GET | `/api/admin/clients/{id}` | Admin | Client profile with full history |
| POST | `/api/contact` | None | Submit public contact form message |
| GET | `/api/admin/contacts` | Admin | List public contact form messages |
