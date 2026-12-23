# EDSPIR Academy — System Architecture & Deployment Guide

> **Status:** Phase 1 (Frontend First) Complete Scaffold | Backend Ready for Phase 3 Integration  
> **Hosting Plan:** Client on **Vercel** · Server on **Render** · Database on **MongoDB Atlas**

---

## 1. Repository Structure

```text
edspire/
├── client/          # Next.js (App Router, TypeScript, Tailwind CSS) — Deploy to Vercel
├── server/          # Node.js + Express + TypeScript + MongoDB (Mongoose) — Deploy to Render
├── docs/            # Architecture, API spec, missing assets checklist, deployment guide
└── EDSPIR_Academy_Project_Description.pdf
```

---

## 2. Deployment Blueprint

### Client → Vercel
- **Root Directory:** `client`
- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Required Environment Variables (`client/.env.local`):**
  ```env
  NEXT_PUBLIC_SITE_URL=https://edspiracademy.com
  NEXT_PUBLIC_API_URL=https://edspir-api.onrender.com/api/v1
  NEXT_PUBLIC_PAYMENT_MODE=frontend-preview
  ```

### Server → Render
- **Root Directory:** `server`
- **Runtime:** Node.js (Web Service)
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Required Environment Variables:**
  ```env
  PORT=5000
  NODE_ENV=production
  MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/edspir
  JWT_SECRET=<strong-random-secret>
  CLIENT_URL=https://edspiracademy.com
  PAYMENT_PROVIDER=stripe_or_telr_or_network_international
  PAYMENT_SECRET_KEY=<provider-secret>
  ```

### Database → MongoDB Atlas
Suggested collections (defined as Mongoose schemas in `server/src/models/`):
1. `users` — Students, instructors, and admins (role-based access control: `student`, `admin`, `staff`)
2. `courses` — Foundation & future advanced programmes, pricing, syllabus, tools, status
3. `batches` — Scheduled cohorts, capacity, dates, venue, instructor references
4. `workshops` — Introductory AED 100 workshops, 3-hour agenda blocks, venue, dates
5. `registrations` — Workshop bookings and course enrolments linked to leads/students
6. `enquiries` — General and course contact form submissions (CRM leads)
7. `payments` — Payment intents, AED amounts, gateway transaction IDs, verification status, receipts
8. `galleryItems` — Approved media items categorised by filmmaking, cinematography, animation, etc.

---

## 3. Approved vs. Pending Items Checklist

See [`MISSING_ASSETS_AND_APPROVALS.md`](./MISSING_ASSETS_AND_APPROVALS.md) for the exact list of branding, contact, legal, media, and payment provider decisions required from EDSPIR Academy before going live.
