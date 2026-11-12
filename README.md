# MERN + TypeScript Personal Portfolio

Personal portfolio website for **Amanuel Abebaw Mengistu**, Full-Stack Web Developer and 3rd Year Computer Science student.

## 1. Project Overview

This application showcases Amanuel's developer profile, technical stack, active software development (**Student Management System — In Progress**), and an integrated contact form connected to a TypeScript Express REST API and MongoDB Atlas.

Key design and architectural characteristics:
- **Purple/Indigo Visual Identity:** Dark mode by default with persistent Light/Dark theme switching (`localStorage`) and zero-flicker initial load.
- **Honest Project & Contact Behavior:** Displays verified fallback project data when MongoDB Atlas is not yet configured, and accurately reports whether contact messages were saved to MongoDB and/or emailed via SMTP without fabricating delivery confirmations.
- **Strict Validation & Security:** End-to-end Zod 4 validation, Helmet HTTP headers, CORS origin filtering, and IP rate limiting on `/api/contact`.

---

## 2. Technologies Used

### Frontend (`client/`)
- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** for subtle animations
- **Lucide React** icons
- **Axios** HTTP client (`client/src/services/api.ts`)
- **React Hook Form** + **@hookform/resolvers** + **Zod 4**

### Backend (`server/`)
- **Node.js** + **Express.js** + **TypeScript**
- **MongoDB Atlas** via **Mongoose**
- **Zod 4** request validation
- **Nodemailer 10** for optional SMTP email notifications
- **Helmet**, **CORS**, and **express-rate-limit**

---

## 3. Folder Structure

```text
mern-portfolio/
├── package.json                 # Root orchestration scripts
├── .gitignore
├── README.md
│
├── client/                      # React + Vite + TypeScript + Tailwind v4
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── common/          # Badge, Button, Card, InputField, SectionHeading, SkeletonCard, TextArea, Toast
│       │   ├── layout/          # Navbar, Footer, ThemeToggle
│       │   └── sections/        # HeroSection, AboutSection, SkillsSection, ProjectsSection, ProjectCard, ContactSection
│       ├── context/             # ThemeContext, ToastContext
│       ├── data/                # portfolioData.ts (profile, nav items, skills)
│       ├── hooks/               # useProjects.ts, useScrollSpy.ts
│       ├── services/            # api.ts (Axios client & error parser)
│       ├── types/               # Shared TypeScript interfaces
│       ├── utils/               # cn.ts
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
│
└── server/                      # Express + TypeScript + Mongoose
    ├── .env.example
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── config/              # db.ts, env.ts, mailer.ts
        ├── controllers/         # healthController.ts, projectController.ts, contactController.ts
        ├── data/                # defaultProjects.ts (Student Management System - In Progress)
        ├── middleware/          # errorHandler.ts, rateLimiter.ts, validateRequest.ts
        ├── models/              # Project.ts, ContactMessage.ts
        ├── routes/              # index.ts, healthRoutes.ts, projectRoutes.ts, contactRoutes.ts
        ├── schemas/             # contactSchema.ts, projectSchema.ts
        ├── scripts/             # seed.ts
        ├── tests/               # api.test.ts
        ├── utils/               # sanitize.ts
        ├── app.ts
        └── index.ts
```

---

## 4. Installation

Prerequisites: **Node.js v18+ (or v20+)** and **npm v9+**.

Install all dependencies (root, server, and client):
```bash
npm run install:all
```

Or install each workspace independently:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

---

## 5. Environment Configuration

**Security Rule:** Never commit `.env` files or expose database URIs or SMTP credentials in `client/` or version control. Only `VITE_*` variables are exposed to the browser bundle.

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env`:
```env
PORT=5000
NODE_ENV=development

# MongoDB Atlas Connection URI (KEEP PRIVATE)
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/mern-portfolio?retryWrites=true&w=majority

# Allowed frontend origin
CORS_ORIGIN=http://localhost:5173

# Optional SMTP Email Configuration (KEEP PRIVATE)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-specific-password
CONTACT_RECEIVER_EMAIL=your-email@example.com
```

- **Configuring MongoDB Atlas:** Create a cluster in MongoDB Atlas, add a database user and IP allowlist entry, and paste the connection string into `MONGODB_URI`. Once configured, you can seed your `Student Management System` document with:
  ```bash
  cd server
  npm run seed
  ```
- **Configuring SMTP (Nodemailer):** Provide valid `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (e.g., an app-specific password), and `CONTACT_RECEIVER_EMAIL`. If omitted or left as placeholders, the API will report `emailSent: false` honestly and will not pretend an email was delivered.

### Frontend (`client/.env`)
Copy `client/.env.example` to `client/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
> Keep only public configuration (such as `VITE_API_BASE_URL`) inside `client/.env`. Never place `MONGODB_URI` or SMTP secrets in `client/`.

---

## 6. Development & Build Commands

### Run Both Frontend and Backend Concurrently (from Root)
```bash
npm run dev
```

### Run Independently
- **Backend (`http://localhost:5000`):**
  ```bash
  cd server
  npm run dev
  ```
- **Frontend (`http://localhost:5173`):**
  ```bash
  cd client
  npm run dev
  ```

### Production Builds & Execution

```bash
# Build both server and client
npm run build

# Start the compiled backend server (listens on port 5000)
npm start

# Optionally preview the production client bundle (from client/)
cd client && npm run preview
```

---

## 7. API Endpoints

| Method | Endpoint | Description | Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Server health and service status | Reports database (`connected \| disconnected \| not_configured`) and `mailerConfigured` boolean |
| `GET` | `/api/projects` | List portfolio projects | Queries MongoDB if connected; otherwise returns fallback `Student Management System` (`In Progress`) |
| `GET` | `/api/projects/:slug` | Fetch single project by slug | Validates lowercase slug format (`400` on invalid slug, `404` if missing) |
| `POST` | `/api/contact` | Submit contact form message | Zod-validated, rate-limited (5 req / 15m per IP); saves to MongoDB if connected and emails if SMTP is configured; returns `503` if neither is available |

---

## 8. Testing & Verification

### Backend Checks
```bash
cd server
npm run typecheck
npm run build
npm test
```

### Frontend Checks
```bash
cd client
npm run typecheck
npm run lint
npm run build
```

---

## 9. Current Status & Honest Notes

- **Live MongoDB Atlas & SMTP:** Database seeding (`npm run seed`) and live SMTP email sending require real credentials in `server/.env` and have not been executed against a live Atlas cluster or mail server in this workspace.
- **Public Contact Placeholders:** Email address and location in `client/src/data/portfolioData.ts` use clearly marked editable placeholders (`[your-email@example.com]`, `[Your City, Country]`) until you add your preferred public contact details.
