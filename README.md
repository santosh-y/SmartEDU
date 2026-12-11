# SmartEdu — VTU Student Academic Performance Analytics & Risk Prediction System

**Institution:** Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC), Ballari  
**Department:** Computer Science and Engineering (CSE)  
**University / Scheme:** VTU · 2022 Scheme (Configurable)  
**Live Deployment:** https://smartedu-mu.vercel.app  
**Mini-Project Report (53 Pages, Print-Ready PDF):** [`SmartEdu_Mini_Project_Report.pdf`](./SmartEdu_Mini_Project_Report.pdf)  
**Editable HTML Report:** [`SmartEdu_Mini_Project_Report.html`](./SmartEdu_Mini_Project_Report.html)

---

## 1. Project Overview

**SmartEdu** is a full-stack academic management, performance analytics, and early academic risk prediction platform built for engineering departments under VTU. It enforces strict role-based access control across **HOD**, **Admin**, and **Faculty**, supports a Draft-to-Approval workflow for attendance and marks across Semesters 1–8 (Sections A, B, and C), provides explainable rule-based risk prediction and faculty interventions, isolates synthetic demo data from official records, and dispatches real faculty assignment emails via Supabase Edge Functions.

### Key Implemented Features
- **Role-Based Authentication & RLS:** Supabase Auth + PostgreSQL Row Level Security enforcing HOD, Admin, and Faculty permissions at both UI and database layers.
- **Student Management:** Add, edit, search (USN/name), filter (semester/section), deactivate, **permanently delete** (with `STUDENT_DELETED` audit logging), and CSV/Excel import & export.
- **Faculty & Section-Independent Assignments:** Provision faculty accounts securely (`create-faculty-account` Edge Function) and assign different faculty per Subject + Semester + Section (A, B, C) while blocking duplicates.
- **Real Faculty Email Notifications:** Automatic Gmail SMTP dispatch (`send-assignment-email` Edge Function) with idempotency keys, delivery tracking, and HOD retry support.
- **Manual & Bulk Academic Data Entry (Semesters 1–8):** Faculty and HOD can enter attendance, internal, assignment, and external marks for every student across all semesters with USN/name search and CSV import.
- **Submission & Approval Workflow:** `Draft → Submitted → Approved / Rejected` with HOD remarks; only approved records feed official SGPA, CGPA, analytics, and risk calculations.
- **Configurable VTU Grading & SGPA/CGPA Engine:** Never invents VTU rules; calculates SGPA, CGPA, and backlogs only when HOD verifies grading rules (`is_verified = true`).
- **Explainable Risk Prediction & Interventions:** Configurable rule-based risk scoring (0–100 → Low / Medium / High Risk) linked to tracked Faculty Interventions and follow-up alerts.
- **Universal Real vs. Demo Data Isolation:** All dashboards, analytics, risk predictions, interventions, and PDF/CSV/Excel reports default to **Real Data** (`is_demo = false`) with a clean **Demo Data** (`is_demo = true`) toggle.

---

## 2. System Architecture & Block Diagrams

### 2.1 Three-Tier System Architecture

```mermaid
flowchart TB
  subgraph Client["Tier 1: Client Presentation (Vercel — React 19 + TypeScript + Vite 8)"]
    UI["Role Dashboards (HOD / Admin / Faculty)"]
    Calc["academicCalc.ts & riskEngine.ts"]
    Charts["Recharts Analytics & Tailwind UI"]
    Exports["jsPDF + AutoTable + SheetJS XLSX"]
  end

  subgraph Supabase["Tier 2: Supabase Auth, API & Edge Functions"]
    Auth["Supabase Auth (GoTrue JWT)"]
    API["PostgREST API Gateway"]
    Edge["Deno Edge Functions\n(create-faculty-account, send-assignment-email)"]
  end

  subgraph Data["Tier 3: Data & External Services"]
    DB[("PostgreSQL 17\n19+ Tables • RLS Policies • Audit Logs")]
    SMTP["Gmail SMTP (TLS 465)\nEncrypted Edge Secrets"]
  end

  Client -->|HTTPS / JWT Bearer| Supabase
  Auth --> DB
  API --> DB
  Edge --> DB
  Edge --> SMTP
```

### 2.2 Role-Based Access Control (RBAC) & RLS Flow

```mermaid
flowchart LR
  HOD["HOD (Full Dept Control)"] --> Guard["AuthContext + ProtectedRoute"]
  Admin["Admin (Operations & Records)"] --> Guard
  Faculty["Faculty (Assigned Classes Only)"] --> Guard
  Guard -->|JWT + auth.uid| RLS["PostgreSQL Row Level Security"]
  RLS --> RoleFn["get_user_role()"]
  RLS --> ScopeFn["faculty_assignments Scope Check"]
  RLS --> LockFn["HOD-Only Approvals & Audit Logs"]
```

### 2.3 Academic Submission & Approval State Machine

```mermaid
stateDiagram-v2
  [*] --> Draft: Faculty / HOD Enters Marks
  Draft --> Submitted: Submit for Review
  Submitted --> Approved: HOD Approves (Locked)
  Submitted --> Rejected: HOD Rejects with Remarks
  Rejected --> Draft: Faculty Corrects & Resubmits
  Approved --> [*]: Updates SGPA, CGPA, Analytics & Risk
```

### 2.4 Faculty Assignment & Real Email Pipeline

```mermaid
flowchart LR
  A["1. HOD Assigns Faculty"] --> B["2. Save faculty_assignments\n+ Pending email_notifications"]
  B --> C["3. Edge Function\nsend-assignment-email"]
  C --> D["4. Gmail SMTP TLS 465"]
  D --> E["5. Update Status (Sent/Failed)\n+ In-App Notification"]
```

---

## 3. Technology Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons, Recharts, SheetJS (`xlsx`), jsPDF (`jspdf` + `jspdf-autotable`)
- **Backend:** Supabase (Authentication, PostgreSQL 17, Row Level Security, Deno Edge Functions)
- **Email:** Gmail SMTP (`smtp.gmail.com:465`) / Resend via `send-assignment-email` Edge Function
- **Hosting:** Vercel (`https://smartedu-mu.vercel.app`)

---

## 4. Installation & Environment Setup

```powershell
cd c:\PROJECTS\smartedu
npm install
```

Copy `.env.example` to `.env.local` and add your public Supabase project credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
```

> **Security Note:** Never put `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, or `SMTP_PASS` in `.env.local` or any `VITE_` variable.

---

## 5. Supabase Setup & Migration Order

Run the SQL migrations in **Supabase → SQL Editor** in exact numerical order:

1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`
3. `supabase/migrations/0003_phase3_rbac_hardening.sql`
4. `supabase/migrations/0004_phase4_academic_management.sql`
5. `supabase/migrations/0005_phase5_academic_records.sql`
6. `supabase/migrations/0006_phase6_analytics_risk.sql`
7. `supabase/migrations/0007_phase6_prediction_details.sql`
8. `supabase/migrations/0008_phase7_interventions_reports.sql`
9. `supabase/migrations/0009_phase8_notifications_email.sql`
10. `supabase/migrations/0010_phase9_demo_data_rls.sql`
11. `supabase/migrations/0011_seed_rymec_3sem_students.sql` (150 RYMEC CSE students across Sections A, B, C)
12. `supabase/migrations/0012_demo_rymec_sem1_to_4.sql` (Isolated Sem 1–4 demo data)

---

## 6. Edge Functions & Email Configuration

Set secrets in Supabase Edge Functions (never in frontend files):

```powershell
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase secrets set SMTP_HOST=smtp.gmail.com SMTP_PORT=465 SMTP_USER=you@domain.com SMTP_PASS=app_password SMTP_FROM="SmartEdu – RYMEC <you@domain.com>"
npx supabase functions deploy send-assignment-email
npx supabase functions deploy create-faculty-account
```

---

## 7. Local Development & Verification Commands

```powershell
# Start local development server
npm run dev

# Type-check and build production bundle
npm run build

# Run static linter (oxlint)
npm run lint

# Run calculation & risk engine unit tests (8/8 tests)
node --test src/lib/academicCalc.test.ts src/lib/riskEngine.test.ts
```

---

## 8. Deployment (Vercel)

SmartEdu is configured with `vercel.json` for SPA client-side route rewrites (`/(.*) -> /index.html`).

```powershell
npx vercel --prod --yes
```

Ensure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are configured in Vercel Project Environment Variables, and add your Vercel production URL to **Supabase → Authentication → URL Configuration**.
