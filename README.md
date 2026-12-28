# Uday Vaibhav Deshpande — Portfolio

Personal full-stack software developer portfolio designed around **The Engineer's Workspace** visual system. Built with React, Vite, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB (Mongoose), and Nodemailer.

## Adding Your Portrait & Resume PDF

- **Original Portrait Photograph:** Save your portrait photo to `src/assets/portrait.jpg`. The Hero portrait frame will automatically display it without cropping alterations or synthetic overlays. Until a file is placed there, the frame renders a clean editorial monogram plate.
- **Resume PDF:** Save your PDF resume to `public/resume.pdf`. The `/resume` page automatically detects it and enables a direct **Download PDF** button alongside the printable **Print / Save as PDF** view.

## Prerequisites

- Node.js 22+
- Optional: MongoDB database URI (for storing contact form submissions)
- Optional: SMTP credentials (for delivering contact form email notifications)

## Installation

```bash
npm install
```

## Environment Variables

Copy `.env.example` to `.env` and populate the variables needed for your deployment:

| Variable | Description |
| --- | --- |
| `PORT` | Server port (defaults to `3000`). |
| `MONGODB_URI` | MongoDB connection string used by Mongoose for contact submissions. |
| `SMTP_HOST` | SMTP server hostname (e.g., `smtp.gmail.com`). |
| `SMTP_PORT` | SMTP port (`587` for STARTTLS, `465` for SSL/TLS). |
| `SMTP_SECURE` | Set to `true` when using port `465`, otherwise `false`. |
| `SMTP_USER` | SMTP account username. |
| `SMTP_PASS` | SMTP password or app-specific password. |
| `SMTP_FROM` | Optional sender address (defaults to `SMTP_USER`). |
| `CONTACT_RECIPIENT_EMAIL` | Destination inbox for inquiries (`udeshpande2613@gmail.com`). |

> Never commit `.env` files or secrets to version control.

## Local Development

```bash
npm run dev
```

This starts the Express server on `http://localhost:3000` with Vite middleware mounted for frontend development and live API endpoints under `/api/*`.

## Production Build & Run

```bash
npm run build
NODE_ENV=production npm start
```

Check TypeScript compilation at any time with:

```bash
npm run lint
```

## API Documentation

### `GET /api/health`

Reports server uptime, MongoDB connectivity state, and whether SMTP email delivery is configured (without exposing any credentials).

```json
{
  "status": "ok",
  "timestamp": "2026-12-27T00:00:00.000Z",
  "uptimeSeconds": 120,
  "services": {
    "api": "up",
    "database": "connected",
    "email": "configured"
  }
}
```

### `POST /api/contact`

Validates, sanitizes, and rate-limits (5 requests per 15 minutes per IP) incoming contact inquiries. Persists submissions to MongoDB (`contact_messages`) and dispatches notification emails independently.

**Request Body:**

```json
{
  "name": "Recruiter Name",
  "email": "recruiter@company.com",
  "subject": "Full Stack Developer Internship",
  "message": "Hello Uday, we would like to schedule an interview."
}
```

**Responses:**
- `201 Created`: Saved to MongoDB (and email delivered if configured).
- `200 OK`: Delivered via email when MongoDB is unavailable or unconfigured.
- `400 Bad Request`: Validation error with `fieldErrors` map.
- `429 Too Many Requests`: Rate limit exceeded.
- `503 Service Unavailable`: Neither database persistence nor email delivery is configured or available (no fake success is returned).
