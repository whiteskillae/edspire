# EDSPIR Academy — API Specification (Phase 3 Plan)

Base URL: `/api/v1`

## Health
- `GET /health` — Server status, environment, MongoDB connection state

## Public Catalogue
- `GET /courses` — List active programmes
- `GET /courses/:slug` — Course detail + confirmed batches
- `GET /workshops` — List upcoming introductory workshops
- `GET /gallery` — List approved gallery items (supports `?category=`)

## Lead Capture & Registrations
- `POST /enquiries` — Submit general or course enquiry
- `POST /workshops/register` — Create pending AED 100 workshop registration
- `POST /enrolments` — Create pending course enrolment

## Auth & Accounts
- `POST /auth/register` — Create student account
- `POST /auth/login` — Authenticate and issue HTTP-only session / JWT
- `POST /auth/logout` — Clear session
- `GET /auth/me` — Get current user profile (role: `student` | `staff` | `admin`)

## Payments (AED)
- `POST /payments/create-intent` — Create gateway checkout session/intent for workshop or course
- `POST /payments/webhook` — Verify gateway webhook signature and mark registration paid
- `GET /payments/:id/receipt` — Fetch verified payment receipt

## Admin (Protected: `admin` / `staff`)
- `GET /admin/overview` — KPIs, recent registrations, revenue summary
- `GET /admin/students` — Student directory
- `CRUD /admin/courses` — Manage programmes and pricing
- `CRUD /admin/batches` — Manage batch dates and capacity
- `CRUD /admin/workshops` — Manage workshops and agenda
- `GET /admin/enquiries` — CRM lead pipeline & status updates
- `GET /admin/payments` — Transactions & refund status
- `CRUD /admin/gallery` — Manage approved media assets
