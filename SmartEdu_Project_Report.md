<div class="cover-page">

# VISVESVARAYA TECHNOLOGICAL UNIVERSITY
### Belagavi, Karnataka - 590018

<br/>

## A MINI-PROJECT REPORT ON
# **SMARTEDU**
### *VTU Student Academic Performance Analytics and Risk Prediction System*

<br/>

Submitted in partial fulfillment of the requirements for the award of the degree of  
### **BACHELOR OF ENGINEERING**  
IN  
### **COMPUTER SCIENCE AND ENGINEERING**

<br/>

**Submitted by:**

| Student Name | University Seat Number (USN) | GitHub Profile |
|---|---|---|
| **[STUDENT FULL NAME]** | **[3VC23CS___ / 3VC24CS___]** | [@santosh-y](https://github.com/santosh-y/SmartEDU) |

<br/>

**Under the Guidance of:**  
**[GUIDE NAME, M.Tech., Ph.D.]**  
Department of Computer Science & Engineering  

<br/>

### **DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING**
## **RAO BAHADUR Y. MAHABALESHWARAPPA ENGINEERING COLLEGE**
*(Affiliated to VTU Belagavi, Approved by AICTE, New Delhi & Accredited by NAAC)*  
**Cantonment, Ballari – 583 104, Karnataka, India**  
**ACADEMIC YEAR: 2025 – 2026**

</div>

---

<div class="page-break"></div>

## INSTITUTIONAL CERTIFICATE

<div class="certificate-box">

### **RAO BAHADUR Y. MAHABALESHWARAPPA ENGINEERING COLLEGE**
#### **Cantonment, Ballari – 583 104, Karnataka**
**Department of Computer Science and Engineering**

<br/>

### **CERTIFICATE**

This is to certify that the mini-project work entitled **"SMARTEDU: VTU Student Academic Performance Analytics and Risk Prediction System"** is a bonafide work carried out by:
* **[STUDENT FULL NAME] (USN: [3VC23CS___])**

in partial fulfillment for the award of degree of **Bachelor of Engineering in Computer Science and Engineering** of the **Visvesvaraya Technological University, Belagavi** during the academic year **2025–2026**. It is certified that all suggestions indicated during internal reviews have been incorporated in this report. The project report has been approved as it satisfies the academic requirements in respect of mini-project work prescribed for the said degree.

<br/><br/><br/>

| __________________________ | __________________________ | __________________________ |
| :---: | :---: | :---: |
| **Internal Guide** | **Head of the Department** | **Principal** |
| **[Guide Name]** | **[HOD Name]** | **[Principal Name]** |
| Dept. of CSE, RYMEC | Professor & HOD, Dept. of CSE | Principal, RYMEC, Ballari |

<br/><br/>

**EXTERNAL VIVA-VOCE EXAMINATION:**

Name of the Examiners:  
1. _____________________________________________ Signature with Date: ______________________  
2. _____________________________________________ Signature with Date: ______________________  

</div>

---

<div class="page-break"></div>

## CANDIDATE DECLARATION

I, the undersigned candidate:
1. **[STUDENT FULL NAME] (USN: [3VC23CS___])**

student of Third Year B.E., Department of Computer Science and Engineering, Rao Bahadur Y. Mahabaleshwarappa Engineering College (RYMEC), Ballari, hereby declare that the mini-project work entitled **"SMARTEDU: VTU Student Academic Performance Analytics and Risk Prediction System"** has been independently carried out by me under the guidance of **[Guide Name]**, Department of Computer Science & Engineering, in partial fulfillment of the requirements for the award of the Degree of **Bachelor of Engineering in Computer Science and Engineering** by Visvesvaraya Technological University, Belagavi during the academic year 2025–2026.

I further declare that this report has not been submitted previously to this or any other university for the award of any degree, diploma, associate-ship, or other similar academic recognition.

<br/><br/>

**Place:** Ballari  
**Date:** December 2026  

<br/>

| Candidate Name | USN | Signature |
|---|---|---|
| **[STUDENT FULL NAME]** | [3VC23CS___] | ________________________ |

---

<div class="page-break"></div>

## ACKNOWLEDGEMENT

The successful completion of this mini-project would not have been possible without the constant encouragement, technical mentorship, and institutional support provided by several individuals.

I express my sincere gratitude to the Management and Principal of **Rao Bahadur Y. Mahabaleshwarappa Engineering College (RYMEC), Ballari**, for providing the computing infrastructure and academic environment required to design, build, and deploy this system.

I am deeply indebted to **[HOD Name]**, Professor and Head of the Department of Computer Science and Engineering, for valuable insights into departmental academic workflows, VTU 2022 Scheme evaluation processes, section-wise faculty subject allocation, and submission approval hierarchies.

I extend heartfelt thanks to my project guide, **[Guide Name]**, for continuous guidance, architectural reviews, and encouragement throughout every phase of implementation, database security hardening, and cloud deployment. Finally, I thank all faculty members, technical staff of the CSE Department, and my peers for their constructive feedback and testing support.

---

<div class="page-break"></div>

## ABSTRACT

Higher education institutions affiliated with Visvesvaraya Technological University (VTU) manage substantial volumes of student academic data across eight semesters, multiple sections (Sections A, B, and C), and diverse theory and laboratory subjects. In traditional departmental workflows, attendance registers, internal assessment marks, assignment scores, external marks, backlog records, and Semester Grade Point Average (SGPA) / Cumulative Grade Point Average (CGPA) calculations are frequently scattered across disconnected spreadsheets and manual registers. This fragmentation delays the identification of academically struggling students until university results are declared, leaving insufficient time for proactive faculty intervention.

**SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System** is a full-stack web application engineered for the Department of Computer Science and Engineering at **Rao Bahadur Y. Mahabaleshwarappa Engineering College (RYMEC), Ballari**, tailored to the VTU 2022 Scheme. The platform unifies academic operations, strict role-based governance, configurable grade evaluation, explainable risk prediction, and closed-loop faculty intervention tracking into a single cloud-native system.

The frontend is built with **React 19, TypeScript, Vite 8, Tailwind CSS, Recharts, jsPDF, and SheetJS (XLSX)** and deployed on **Vercel** (`https://smartedu-mu.vercel.app`). The backend is powered by **Supabase**, utilizing **PostgreSQL 17** across 12 structured SQL migrations, **Row Level Security (RLS)** policies, Supabase Authentication (GoTrue), and **Deno Edge Functions**. Three distinct roles—**HOD**, **Admin**, and **Faculty**—are enforced at both the frontend routing layer and the PostgreSQL RLS layer so faculty can access only their assigned subjects, semesters, and sections.

Key capabilities include: (1) complete Student, Faculty, Subject, Semester, Section, and Academic Year management with unique USN validation and permanent deletion with audit logging; (2) section-independent Faculty Subject Assignments with automated real email notifications via **Gmail SMTP** through a secure Edge Function (`send-assignment-email`) with idempotency and retry support; (3) Draft-to-Approval academic marks and attendance entry across Semesters 1–8 with bulk CSV import; (4) configurable VTU grading rules preventing fabricated SGPA/CGPA calculations when rules are unverified; (5) an explainable, configurable rule-based **Academic Risk Prediction Engine** (`riskEngine.ts`) that scores students (0–100) into Low, Medium, and High Risk without treating missing values as zero; (6) Faculty Intervention tracking with follow-up alerts and in-app notifications; and (7) strict **Real vs. Demo Data isolation** (`is_demo` partitioning) across dashboards, analytics, and PDF/CSV/Excel exports.

---

<div class="page-break"></div>

## TABLE OF CONTENTS

- **FRONT MATTER**
  - Institutional Certificate
  - Candidate Declaration
  - Acknowledgement
  - Abstract
  - List of Figures
  - List of Tables
  - List of Abbreviations
- **CHAPTER 1: INTRODUCTION**
  - 1.1 Context and Institutional Background
  - 1.2 Motivation
  - 1.3 Problem Statement
  - 1.4 Project Objectives
  - 1.5 Scope and Applicability (In Scope / Out of Scope)
  - 1.6 Report Organization
- **CHAPTER 2: LITERATURE SURVEY & FEASIBILITY STUDY**
  - 2.1 Review of Existing Academic Management Systems
  - 2.2 Comparative Analysis Matrix
  - 2.3 Identified Engineering & Research Gaps
  - 2.4 Feasibility Analysis (Technical, Operational, Economic)
- **CHAPTER 3: SYSTEM REQUIREMENTS SPECIFICATION (SRS)**
  - 3.1 Functional Requirements by Stakeholder Role (HOD, Admin, Faculty)
  - 3.2 Non-Functional Requirements
  - 3.3 Hardware and Software Environment Specifications
  - 3.4 Mathematical Formulations and Governing Equations
- **CHAPTER 4: SYSTEM ARCHITECTURE & DESIGN**
  - 4.1 High-Level System Architecture Block Diagram
  - 4.2 Data Flow Diagrams (DFD Level 0 & Level 1)
  - 4.3 Unified Modeling Language (UML) Diagrams (Use Case, Sequence, Activity, Class, State Machine)
  - 4.4 Entity-Relationship (ER) Modeling & Complete Data Dictionaries
- **CHAPTER 5: DETAILED IMPLEMENTATION & MODULES**
  - 5.1 Frontend Engineering & Theme Architecture
  - 5.2 Role-Based Authentication & PostgreSQL RLS Security Engine
  - 5.3 Student, Faculty & Section-Independent Assignment Modules
  - 5.4 Configurable VTU Grading & SGPA/CGPA Calculation Engine
  - 5.5 Academic Data Entry, Bulk Import & Approval Workflow
  - 5.6 Explainable Rule-Based Academic Risk Prediction Engine
  - 5.7 Faculty Interventions & In-App Notification System
  - 5.8 Institutional Gmail SMTP Email Delivery & Edge Functions
  - 5.9 Strict Real vs. Demo Data Isolation Architecture
- **CHAPTER 6: SOFTWARE TESTING & QUALITY ASSURANCE**
  - 6.1 Testing Methodology & Strategy
  - 6.2 Automated Unit Tests & Comprehensive Test Cases
  - 6.3 Security, Vulnerability & RLS Testing
  - 6.4 Build, Lint & Cross-Browser Verification
- **CHAPTER 7: RESULTS, PERFORMANCE & DEPLOYMENT TELEMETRY**
  - 7.1 Visual Interface Showcase & Module Walkthrough
  - 7.2 Academic Analytics & Risk Benchmarks
  - 7.3 Production Cloud Deployment Telemetry
- **CHAPTER 8: CONCLUSION & FUTURE ENHANCEMENTS**
  - 8.1 Concluding Remarks
  - 8.2 Future Scope & Proposed Enhancements
- **REFERENCES & BIBLIOGRAPHY**
- **APPENDIX A: SUPABASE EDGE FUNCTIONS & API SPECIFICATION**
- **APPENDIX B: DATABASE SQL SCHEMA DDL & RLS POLICIES**

---

## LIST OF FIGURES

| Figure No. | Title | Section |
|---|---|---|
| Figure 4.1 | Three-Tier Full-Stack System Architecture Block Diagram | 4.1 |
| Figure 4.2 | Data Flow Diagram — Level 0 (Context Diagram) | 4.2 |
| Figure 4.3 | Data Flow Diagram — Level 1 (Academic Evaluation & Risk Lifecycle) | 4.2 |
| Figure 4.4 | UML Use Case Diagram (HOD, Admin, Faculty) | 4.3.1 |
| Figure 4.5 | UML Sequence Diagram — Faculty Assignment & SMTP Email Delivery | 4.3.2 |
| Figure 4.6 | UML Sequence Diagram — Marks Entry, Submission & HOD Approval | 4.3.2 |
| Figure 4.7 | UML Activity Diagram — Explainable Risk Prediction & Intervention Loop | 4.3.3 |
| Figure 4.8 | UML Class Diagram — Core TypeScript Domain & Calculation Modules | 4.3.4 |
| Figure 4.9 | UML State Machine Diagram — Academic Submission Lifecycle | 4.3.5 |
| Figure 4.10 | Entity-Relationship (ER) Diagram — Supabase PostgreSQL Schema | 4.4 |
| Figure 5.1 | Strict Real vs. Demo Data Isolation Architecture | 5.9 |

---

## LIST OF TABLES

| Table No. | Title | Section |
|---|---|---|
| Table 2.1 | Comparative Analysis of Academic Tracking Approaches | 2.2 |
| Table 3.1 | Hardware & Software Environment Specifications | 3.3 |
| Table 4.1 | Data Dictionary — Core Identity, Student & Faculty Tables | 4.4 |
| Table 4.2 | Data Dictionary — Academic Records, Grading, Risk & Intervention Tables | 4.4 |
| Table 4.3 | Data Dictionary — Notifications, Audit & Demo Isolation Tables | 4.4 |
| Table 5.1 | Application Routes & Role Access Control Matrix | 5.2 |
| Table 5.2 | Worked SGPA Calculation Example (Verified Grading Config) | 5.4 |
| Table 5.3 | Default Configurable Performance Category & Risk Thresholds | 5.6 |
| Table 5.4 | Worked Risk Score Computation Example (`riskEngine.ts`) | 5.6 |
| Table 6.1 | Automated Unit Test Cases & Execution Results (`8/8` Passed) | 6.2 |
| Table 6.2 | End-to-End Functional & Security Test Matrix | 6.2 |
| Table 6.3 | Production Build, Lint & Deployment Verification | 6.4 |
| Table 7.1 | Production Cloud Deployment Telemetry (Vercel & Supabase) | 7.3 |

---

## LIST OF ABBREVIATIONS

| Acronym | Full Form |
|---|---|
| API | Application Programming Interface |
| CBCS | Choice Based Credit System |
| CGPA | Cumulative Grade Point Average |
| CIE | Continuous Internal Evaluation |
| CSV | Comma-Separated Values |
| DDL | Data Definition Language |
| DFD | Data Flow Diagram |
| ER | Entity-Relationship |
| HOD | Head of Department |
| JWT | JSON Web Token |
| PDF | Portable Document Format |
| RBAC | Role-Based Access Control |
| RLS | Row Level Security |
| RYMEC | Rao Bahadur Y. Mahabaleshwarappa Engineering College |
| SEE | Semester End Examination |
| SGPA | Semester Grade Point Average |
| SMTP | Simple Mail Transfer Protocol |
| SRS | System Requirements Specification |
| UML | Unified Modeling Language |
| USN | University Seat Number |
| VTU | Visvesvaraya Technological University |

---

<div class="page-break"></div>

# CHAPTER 1: INTRODUCTION

## 1.1 Context and Institutional Background

Engineering colleges affiliated with **Visvesvaraya Technological University (VTU)** operate under a structured eight-semester Credit-Based Choice System (CBCS). At **Rao Bahadur Y. Mahabaleshwarappa Engineering College (RYMEC), Ballari**, the Department of Computer Science and Engineering (CSE) manages multiple sections (Sections A, B, and C) per admission batch, each comprising 50–65 students enrolled across core subjects, laboratory courses, and electives.

Effective academic governance requires continuous coordination among three distinct institutional roles:
1. **Head of Department (HOD):** Oversees department-wide student performance, faculty workload allocation, grading rule verification, academic submission approvals, risk monitoring, and accreditation reporting.
2. **Department Admin:** Maintains student directories, handles bulk CSV/Excel onboarding, configures subjects and academic years, and generates authorized administrative reports.
3. **Teaching Faculty:** Manages attendance, continuous internal evaluation (CIE) marks, assignment marks, and external marks for assigned classes, and executes targeted academic interventions for struggling learners.

## 1.2 Motivation

In conventional departmental workflows, attendance sheets, internal marks registers, and backlog lists exist in disconnected spreadsheets maintained by individual faculty members. By the time a department compiles semester performance, university examinations have already concluded—leaving no window for early remedial intervention. Furthermore, shared spreadsheets provide no row-level security, no automated validation against maximum marks, and no auditable link between a student’s academic decline and faculty counselling actions.

## 1.3 Problem Statement

Design and implement a secure, full-stack, role-enforced web platform—**SmartEdu**—that centralizes student academic records across Semesters 1–8 for Sections A, B, and C; enforces database-level authorization via PostgreSQL Row Level Security (RLS); calculates SGPA, CGPA, and backlogs strictly from HOD-approved records and verified grading rules; predicts academic risk using an explainable rule-based engine; automates real faculty assignment email notifications; and isolates synthetic demonstration data from official institutional records.

## 1.4 Project Objectives

1. **Role-Enforced Security:** Implement HOD, Admin, and Faculty roles backed by Supabase Authentication and PostgreSQL RLS policies, preventing privilege escalation and unauthorized cross-section access.
2. **Complete Academic Lifecycle:** Support Student Management (including permanent delete with audit logs), Faculty Provisioning, Section-Independent Subject Assignments, and Manual/CSV Marks & Attendance Entry across Semesters 1–8.
3. **Zero-Fabrication Evaluation:** Ensure SGPA, CGPA, and pass/fail status remain explicitly marked as *Pending* or *Not Available* until grading rules are verified by the HOD and records are approved.
4. **Explainable Risk & Interventions:** Build a configurable, transparent risk prediction engine (`Low`, `Medium`, `High Risk`) coupled with tracked Faculty Interventions and follow-up notifications.
5. **Real Email & Export Pipelines:** Dispatch real assignment emails via Gmail SMTP through Supabase Edge Functions, and export institutional PDF, CSV, and Excel reports.
6. **Demo Data Isolation:** Maintain strict `is_demo` partitioning across all dashboards, analytics, predictions, interventions, and reports.

## 1.5 Scope and Applicability

### In Scope
- RYMEC CSE Department (VTU 2022 Scheme, Academic Year 2025–26, Batch 2023–24, Sections A, B, C, Semesters 1–8).
- Authenticated dashboards for HOD, Admin, and Faculty with 24+ functional routes.
- Automated email delivery via Deno Edge Functions and Gmail SMTP secrets.
- Configurable performance categories, risk thresholds, and VTU grading scales.

### Out of Scope
- Automated scraping of external VTU university result portals.
- Unsupervised black-box machine learning predictions without verified historical multi-year cohorts.
- Public self-registration for privileged HOD, Admin, or Faculty accounts.

## 1.6 Report Organization

Chapter 2 presents the literature survey and feasibility study. Chapter 3 specifies functional/non-functional requirements and mathematical formulations. Chapter 4 details the architecture with Mermaid block, DFD, UML, and ER diagrams. Chapter 5 explains module implementations. Chapter 6 covers testing and QA. Chapter 7 presents UI walkthroughs and deployment telemetry. Chapter 8 concludes with future scope, followed by References and Appendices A & B.

---

<div class="page-break"></div>

# CHAPTER 2: LITERATURE SURVEY & FEASIBILITY STUDY

## 2.1 Review of Existing Academic Systems

### 1. University Examination Portals (VTU Results Portal)
Official university portals publish end-semester SGPA, CGPA, and pass/fail results after examinations conclude. While authoritative for final transcripts, they offer zero mid-semester visibility into attendance shortages, internal marks trends, or faculty interventions.

### 2. Legacy Campus ERP Systems
Commercial campus ERPs focus primarily on admissions, fee collection, payroll, and timetable management. They typically rely on rigid vendor-hardcoded grading rules, lack section-independent assignment workflows, and provide minimal or opaque student risk analytics.

### 3. Spreadsheet & Register-Based Departmental Tracking
Many departments rely on Excel workbooks circulated over email or messaging apps. This approach suffers from version conflicts, accidental formula corruption, lack of row-level access control, and inability to track follow-up interventions systematically.

## 2.2 Comparative Analysis Matrix

| Feature / Capability | Manual / Excel Sheets | Generic Campus ERP | SmartEdu (Proposed) |
|---|---|---|---|
| **Database-Level Security (RLS)** | None (file password only) | UI-level hiding only | PostgreSQL RLS + Route Guards |
| **Section-Independent Assignments** | Manual lists | Often rigid | Per Subject + Semester + Section (A/B/C) |
| **Real Assignment Emails** | Manual email | Basic / Absent | Deno Edge Function + Gmail SMTP + Retry |
| **Marks Approval Workflow** | Paper sign-off | Basic lock | `Draft → Submitted → Approved / Rejected` |
| **VTU Rule Configurability** | Hardcoded formulas | Vendor-locked | Editable JSONB + `is_verified` safeguard |
| **Explainable Risk Prediction** | None | Absent / Black-box | Configurable 0–100 Rule Engine + Reasons |
| **Intervention Tracking** | Physical logbooks | Not integrated | Status workflow, history & overdue alerts |
| **Demo Data Isolation** | Separate file | Pollutes live DB | `is_demo` column + UI toggle + batch delete |

## 2.3 Identified Engineering & Research Gaps

1. **Absence of Closed-Loop Intervention:** Existing tools either calculate marks or store counselling notes separately; none link approved academic risk directly to assigned faculty follow-ups.
2. **Premature Zero-Substitution:** Many dashboards treat unentered marks as `0`, artificially inflating failure rates. SmartEdu explicitly ignores `null` records and displays *Not Available*.
3. **Lack of Safe Demonstration Environments:** Academic software often mixes dummy test records with real student data. SmartEdu solves this via database-wide `is_demo` partitioning.

## 2.4 Feasibility Analysis

### 1. Technical Feasibility
Built on proven, open-standard technologies (React 19, TypeScript, Vite 8, PostgreSQL 17, Supabase Auth, Deno Edge Functions). TypeScript strict compilation and automated Node.js unit tests ensure long-term maintainability.

### 2. Operational Feasibility
Role-specific dashboards mirror existing RYMEC departmental workflows (HOD oversight, Admin student management, Faculty marks entry), requiring minimal training.

### 3. Economic Feasibility
Uses free/open-source frontend libraries and serverless cloud tiers (Vercel & Supabase), eliminating proprietary ERP licensing costs.

---

<div class="page-break"></div>

# CHAPTER 3: SYSTEM REQUIREMENTS SPECIFICATION (SRS)

## 3.1 Functional Requirements by Stakeholder Role

### 1. Head of Department (HOD)
- Full department dashboard with Real/Demo data toggle and KPIs (Total Students, Total Faculty, Pending Submissions, High-Risk & Active Interventions).
- Provision, edit, and deactivate Faculty accounts; assign Faculty to Subjects, Semesters (1–8), and Sections (A, B, C) with automatic email dispatch.
- Configure and verify VTU grading scales (`is_verified`), performance category thresholds, and risk weights.
- Review, Approve, or Reject faculty academic submissions with remarks.
- View department-wide Analytics, Risk Predictions, Interventions, Email History (with retry), Audit Logs, and Demo Data batches.

### 2. Department Admin
- Full Student Management: Add, Edit, Search (USN/name), Filter (semester/section), Deactivate, Permanently Delete (with confirmation & audit log), and CSV/Excel Import/Export.
- Manage authorized Faculty profiles, Subjects, Semesters, and Academic Years.
- Generate permitted PDF/CSV/Excel reports and manage isolated Demo Data batches.
- Strictly restricted from bypassing HOD-only grading verification, submission approvals, or audit logs.

### 3. Teaching Faculty
- View `My Assignments` scoped exclusively to their assigned subjects, sections, and semesters.
- Enter attendance and internal, assignment, and external marks across Semesters 1–8 manually or via CSV import; save as Draft or Submit for HOD approval.
- Correct and resubmit Rejected records; cannot modify Approved records.
- View analytics and risk explanations for assigned students; create and update Faculty Interventions with follow-up dates.

## 3.2 Non-Functional Requirements

### 1. Performance & Scalability
- Indexed PostgreSQL queries on `(is_demo, section_id)`, `(student_id, semester_id)`, and unique USNs ensure sub-second dashboard loads across 150+ students and 8 semesters.
- Vite code-splitting separates vendor chunks (`vendor-charts`, `vendor-pdf`, `vendor-xlsx`, `vendor-supabase`).

### 2. Security & Data Integrity
- Zero exposure of `SUPABASE_SERVICE_ROLE_KEY` or `SMTP_PASS` in frontend bundles.
- PostgreSQL `CHECK` constraints enforce `classes_attended <= classes_conducted` and `current_semester BETWEEN 1 AND 8`.
- RLS policies prevent users from updating their own `profiles.role`.

### 3. Reliability & Availability
- Non-blocking email pipeline: assignment persistence succeeds even if SMTP encounters a transient failure; failed emails are queued for HOD retry.

## 3.3 Hardware and Software Environment Specifications

| Component | Specification |
|---|---|
| **Client Hardware** | Dual-core CPU, 4 GB RAM, Modern Web Browser (Chrome / Edge / Firefox) |
| **Frontend Stack** | React 19.3.1, TypeScript 7.0.2, Vite 8.4.0, Tailwind CSS 4.3.5, Recharts 3.11.3 |
| **Document & Export** | jsPDF 4.2.1, jspdf-autotable 5.0.9, SheetJS (`xlsx`) 0.18.5 |
| **Backend & Database** | Supabase Cloud (PostgreSQL 17, GoTrue Auth, PostgREST, Deno Edge Runtime) |
| **Email Gateway** | Gmail SMTP (`smtp.gmail.com:465` TLS) via Supabase Edge Function Secrets |
| **Hosting & VCS** | Vercel Production CDN (`https://smartedu-mu.vercel.app`), GitHub (`santosh-y/SmartEDU`) |

## 3.4 Mathematical Formulations and Governing Equations

### 1. Attendance Percentage (`academicCalc.ts`)

$$\text{Attendance \%} = \begin{cases} \text{null}, & \text{if } C \le 0 \text{ or } A < 0 \text{ or } A > C \\ \text{round}\left(\frac{A}{C} \times 100,\ 2\right), & \text{otherwise} \end{cases}$$

where $A$ is `classes_attended` and $C$ is `classes_conducted`.

### 2. Semester Grade Point Average (SGPA)

$$\text{SGPA} = \frac{\sum_{i=1}^{n} (c_i \times g_i)}{\sum_{i=1}^{n} c_i}$$

evaluated **only** when `gradingConfig.is_verified === true`, where $c_i$ is subject credits and $g_i$ is the mapped grade point ($0$ if failed).

### 3. Cumulative Grade Point Average (CGPA)

$$\text{CGPA} = \frac{\sum_{k \in S_{\text{approved}}} (\text{SGPA}_k \times C_k)}{\sum_{k \in S_{\text{approved}}} C_k}$$

where $S_{\text{approved}}$ is the set of semesters with `isApproved === true`, non-null `sgpa`, and $C_k > 0$.

### 4. Bounded Explainable Risk Score (`riskEngine.ts`)

$$\text{RiskScore} = \min\Big(100,\ \max\big(0,\ \text{round}(w_{\text{att}} + w_{\text{backlog}} + w_{\text{gpa}} + w_{\text{drop}} + w_{\text{cie}} + w_{\text{assign}})\big)\Big)$$

- **High Risk:** $\text{RiskScore} \ge 60$
- **Medium Risk:** $30 \le \text{RiskScore} < 60$
- **Low Risk:** $\text{RiskScore} < 30$

---

<div class="page-break"></div>

# CHAPTER 4: SYSTEM ARCHITECTURE & DESIGN

## 4.1 High-Level System Architecture Block Diagram

```mermaid
flowchart TB
  subgraph Tier1["TIER 1: CLIENT PRESENTATION LAYER (Vercel Edge CDN — React 19 + TypeScript + Vite 8)"]
    Dash["Role Dashboards\n(HOD / Admin / Faculty)"]
    Engines["Academic & Risk Engines\n(academicCalc.ts & riskEngine.ts)"]
    Charts["Analytics & Charts\n(Recharts + Tailwind + Lucide)"]
    Exports["Export Subsystems\n(jsPDF + AutoTable + XLSX)"]
  end

  subgraph Tier2["TIER 2: SUPABASE AUTHENTICATION, API GATEWAY & EDGE FUNCTIONS"]
    Auth["Supabase Auth (GoTrue)\nEmail/Password JWT + Sessions"]
    REST["PostgREST API Gateway\nAuto-generated REST + RLS Context"]
    Edge["Deno Edge Functions\ncreate-faculty-account | send-assignment-email"]
  end

  subgraph Tier3["TIER 3: DATA & EXTERNAL SERVICES"]
    PG[("PostgreSQL 17 Database\n19+ Normalized Tables • RLS Policies • is_demo Partitioning • Audit Logs")]
    SMTP["Gmail SMTP (smtp.gmail.com:465)\nEncrypted Supabase Secrets"]
  end

  Dash --> REST
  Engines --> REST
  Charts --> REST
  Exports --> REST
  Dash --> Auth
  Dash --> Edge
  Auth --> PG
  REST --> PG
  Edge --> PG
  Edge --> SMTP
```
*Figure 4.1: Three-Tier Full-Stack System Architecture Block Diagram*

## 4.2 Data Flow Diagrams (DFDs)

### DFD Level 0 (Context Level)

```mermaid
flowchart LR
  HOD["HOD\n(External Entity)"] -->|Assignments, Approvals, Rules| Sys(("0.0\nSmartEdu\nSystem"))
  Sys -->|Dept Analytics, Reports, Audits| HOD
  Faculty["Faculty\n(External Entity)"] -->|Attendance, Marks, Interventions| Sys
  Sys -->|Assigned Classes, Emails, Alerts| Faculty
  Admin["Admin\n(External Entity)"] -->|Student/Subject CSVs, Config| Sys
  Sys -->|Permitted Reports, Directory| Admin
```
*Figure 4.2: Data Flow Diagram — Level 0 (Context Diagram)*

### DFD Level 1 (Core Functional Subsystems)

```mermaid
flowchart TB
  P1["1.0 Marks &\nAttendance Entry"] --> P2["2.0 Submission &\nHOD Approval"]
  P2 --> P3["3.0 SGPA, CGPA\n& Backlog Calc"]
  P3 --> P4["4.0 Risk Engine\n& Categorization"]

  P1 --> D1[("D1: student_subject_records\nD2: academic_submissions")]
  P2 --> D1
  P3 --> D2[("D3: student_academic_records\nD4: backlogs & grading_configs")]
  P4 --> D3[("D5: performance_predictions\nD6: faculty_interventions")]

  D2 --> P5["5.0 Analytics & Exports\n(Recharts, PDF, CSV, Excel)"]
  D3 --> P6["6.0 Faculty Interventions\n& Notifications"]
```
*Figure 4.3: Data Flow Diagram — Level 1 (Academic Evaluation & Risk Lifecycle)*

## 4.3 Unified Modeling Language (UML) Diagrams

### 4.3.1 Use Case Diagram

```mermaid
flowchart LR
  HOD(["HOD"])
  Admin(["Admin"])
  Faculty(["Faculty"])

  subgraph SmartEdu["SmartEdu System Boundary"]
    UC1("Login & Role Session")
    UC2("Manage Students & Delete")
    UC3("Provision & Assign Faculty")
    UC4("Trigger Assignment Email")
    UC5("Configure Grading & Risk Rules")
    UC6("Enter Marks & Attendance")
    UC7("Approve / Reject Submissions")
    UC8("View Analytics & Risk")
    UC9("Manage Interventions")
    UC10("Export PDF / CSV / Excel")
    UC11("Manage Demo Data Batches")
  end

  HOD --> UC1 & UC2 & UC3 & UC4 & UC5 & UC6 & UC7 & UC8 & UC9 & UC10 & UC11
  Admin --> UC1 & UC2 & UC3 & UC10 & UC11
  Faculty --> UC1 & UC6 & UC8 & UC9 & UC10
```
*Figure 4.4: UML Use Case Diagram (HOD, Admin, Faculty)*

### 4.3.2 Sequence Diagrams

```mermaid
sequenceDiagram
  autonumber
  actor HOD
  participant UI as FacultyAssignmentsPage
  participant DB as PostgreSQL (RLS)
  participant EF as Edge Function (send-assignment-email)
  participant Mail as Gmail SMTP (465)
  actor Fac as Faculty Inbox

  HOD->>UI: Select Faculty, Subject, Sem, Section
  UI->>DB: INSERT faculty_assignments (unique check)
  DB-->>UI: Assignment Saved (UUID)
  UI->>DB: INSERT email_notifications (Pending + idempotency_key)
  UI->>EF: POST /send-assignment-email (JWT Bearer)
  EF->>EF: Verify JWT & HOD/Admin Role
  EF->>Mail: Send TLS Email with Assignment Details
  Mail-->>EF: 250 OK (Message ID)
  EF->>DB: UPDATE email_notifications (status = 'Sent')
  EF->>DB: INSERT notifications (in-app bell alert)
  Mail-->>Fac: Real Email Delivered
```
*Figure 4.5: UML Sequence Diagram — Faculty Assignment & SMTP Email Delivery*

```mermaid
sequenceDiagram
  autonumber
  actor Fac as Faculty
  participant Entry as AcademicEntryPage
  participant DB as PostgreSQL
  actor HOD
  participant Rev as SubmissionReviewPage

  Fac->>Entry: Select Year, Sem (1-8), Section, Subject
  Entry->>DB: Load Section Students & Existing Drafts
  Fac->>Entry: Enter Attendance & Marks (Manual / CSV)
  Fac->>DB: Save Draft -> Submit (status = 'Submitted')
  HOD->>Rev: Open Pending Submissions
  alt Records Valid
    HOD->>DB: Approve Submission (is_approved = true)
    DB-->>Fac: In-App Notification (Approved)
  else Corrections Needed
    HOD->>DB: Reject Submission + HOD Remarks
    DB-->>Fac: In-App Notification (Rejected)
  end
```
*Figure 4.6: UML Sequence Diagram — Marks Entry, Submission & HOD Approval*

### 4.3.3 Activity Diagram

```mermaid
flowchart TD
  Start(["Start Risk Evaluation"]) --> Fetch["Fetch Approved Records\n(is_approved = true, is_demo = mode)"]
  Fetch --> NullCheck{"Are All Metrics\nNull?"}
  NullCheck -->|Yes| Insuff["Category: Insufficient Academic Data"]
  NullCheck -->|No| Score["Compute Weighted Risk Score (0-100)\nSkipping Null Fields"]
  Score --> Classify{"Score >= 60?"}
  Classify -->|Yes| High["High Risk -> Trigger Intervention"]
  Classify -->|30-59| Med["Medium Risk -> Monitor Progress"]
  Classify -->|< 30| Low["Low Risk -> Standard Tracking"]
  High --> FollowUp["Faculty Creates Intervention\n& Sets Follow-Up Date"]
  FollowUp --> End(["End"])
  Med --> End
  Low --> End
  Insuff --> End
```
*Figure 4.7: UML Activity Diagram — Explainable Risk Prediction & Intervention Loop*

### 4.3.4 Class Diagram

```mermaid
classDiagram
  class AuthContext {
    +UserProfile user
    +boolean loading
    +signIn(email, password)
    +signOut()
  }
  class AcademicCalc {
    +calculateAttendancePercentage(attended, conducted)
    +evaluateSubjectResult(item, gradingConfig)
    +calculateSemesterSgpa(items, gradingConfig)
    +calculateCumulativeCgpa(semesters)
  }
  class RiskEngine {
    +CategoryThresholds DEFAULT_CATEGORY_THRESHOLDS
    +RiskThresholds DEFAULT_RISK_THRESHOLDS
    +evaluateStudentAnalytics(input, catCfg, riskCfg)
  }
  class PdfReport {
    +generatePdfReport(options: PdfReportOptions)
  }
  AuthContext --> AcademicCalc : authorizes
  AcademicCalc --> RiskEngine : feeds approved GPA/attendance
  RiskEngine --> PdfReport : exports risk summary
```
*Figure 4.8: UML Class Diagram — Core TypeScript Domain & Calculation Modules*

### 4.3.5 State Machine Diagram

```mermaid
stateDiagram-v2
  [*] --> Draft: Faculty / HOD Enters Records
  Draft --> Submitted: Faculty Clicks Submit
  Submitted --> Approved: HOD Approves (Locked)
  Submitted --> Rejected: HOD Rejects with Remarks
  Rejected --> Draft: Faculty Edits & Resubmits
  Approved --> [*]: Feeds Official SGPA, Analytics & Risk
```
*Figure 4.9: UML State Machine Diagram — Academic Submission Lifecycle*

## 4.4 Entity-Relationship (ER) Modeling & Data Dictionary

```mermaid
erDiagram
  profiles ||--o| faculty : "links"
  faculty ||--o{ faculty_assignments : "assigned"
  subjects ||--o{ faculty_assignments : "taught_in"
  semesters ||--o{ faculty_assignments : "scheduled_for"
  sections ||--o{ faculty_assignments : "section"
  sections ||--o{ students : "contains"
  students ||--o{ student_subject_records : "earns"
  subjects ||--o{ student_subject_records : "evaluated_in"
  students ||--o{ student_academic_records : "summarized_in"
  students ||--o{ performance_predictions : "scored_by"
  students ||--o{ faculty_interventions : "supported_by"
  faculty ||--o{ faculty_interventions : "manages"
  faculty_assignments ||--o{ email_notifications : "triggers"
  profiles ||--o{ audit_logs : "records"
```
*Figure 4.10: Entity-Relationship (ER) Diagram — Supabase PostgreSQL Schema*

### Complete Data Dictionaries

#### Table 4.1: Data Dictionary — Core Identity, Student & Faculty Tables

| Table | Column | Type | Constraints / Purpose |
|---|---|---|---|
| `profiles` | `id` | `uuid` | PK, FK → `auth.users(id)` |
| `profiles` | `role` | `text` | `'hod' | 'admin' | 'faculty'` (RLS-protected from self-update) |
| `students` | `id`, `usn` | `uuid`, `text` | PK, `UNIQUE(usn)` (e.g. `3VC24CS001`) |
| `students` | `section_id`, `current_semester` | `uuid`, `int` | FK → `sections`, Check `1..8` |
| `students` | `is_demo`, `demo_batch_id` | `bool`, `uuid` | Isolates synthetic demo students from real data |
| `faculty` | `id`, `profile_id`, `faculty_code` | `uuid`, `uuid`, `text` | PK, FK → `profiles`, `UNIQUE(faculty_code)` |
| `subjects` | `subject_code`, `credits` | `text`, `numeric` | Configurable max internal, assignment, external marks |
| `faculty_assignments` | `faculty_id`, `subject_id`, `semester_id`, `section_id` | `uuid` | `UNIQUE(subject_id, semester_id, section_id, academic_year_id)` |

#### Table 4.2: Data Dictionary — Academic Records, Grading, Risk & Intervention Tables

| Table | Key Columns | Purpose |
|---|---|---|
| `student_subject_records` | `classes_conducted`, `classes_attended`, `internal_marks`, `assignment_marks`, `external_marks`, `is_approved`, `is_demo` | Stores per-subject attendance and marks with `classes_attended <= classes_conducted` |
| `academic_submissions` | `assignment_id`, `faculty_id`, `status`, `hod_remarks`, `reviewed_by` | Tracks `Draft → Submitted → Approved / Rejected` workflow |
| `student_academic_records` | `student_id`, `semester_id`, `sgpa`, `cgpa`, `avg_attendance`, `backlog_count`, `is_approved`, `is_demo` | Approved semester summaries for analytics & risk engine |
| `grading_configs` | `department_id`, `scheme`, `is_verified`, `grade_scale (jsonb)`, `pass_criteria (jsonb)` | HOD-verified VTU grading rules |
| `performance_predictions` | `student_id`, `performance_category`, `risk_level`, `risk_score`, `explanation (jsonb)`, `is_demo` | Explainable risk predictions |
| `faculty_interventions` | `student_id`, `faculty_id`, `intervention_type`, `reason`, `action_taken`, `follow_up_date`, `status`, `is_demo` | Closed-loop student support cases |

#### Table 4.3: Data Dictionary — Notifications, Audit & Demo Isolation Tables

| Table | Key Columns | Purpose |
|---|---|---|
| `notifications` | `recipient_profile_id`, `subject`, `body`, `channel`, `is_read` | In-app notifications for header bell & Notifications page |
| `email_notifications` | `assignment_id`, `recipient_email`, `status`, `provider_message_id`, `idempotency_key` | Real SMTP email tracking & retry log |
| `audit_logs` | `actor_profile_id`, `action`, `entity_type`, `entity_id`, `details (jsonb)` | Immutable audit trail (`STUDENT_DELETED`, approvals, demo actions) |
| `demo_batches` | `id`, `batch_label`, `created_by`, `student_count`, `record_count` | Tracks synthetic demo batches for safe deletion |

---

<div class="page-break"></div>

# CHAPTER 5: DETAILED IMPLEMENTATION & MODULES

## 5.1 Frontend Engineering & Theme Architecture

The React 19 frontend uses a modular folder layout under `src/` (`components/ui`, `config`, `context`, `layouts`, `lib`, `pages`, `types`). `ThemeContext.tsx` supports a clean minimalist light theme (default) and optional dark mode, while `DashboardLayout.tsx` provides a responsive collapsible sidebar, header notification bell with live unread count, and role badge.

## 5.2 Role-Based Authentication & PostgreSQL RLS Security Engine

| Route Path | Page Component | Allowed Roles |
|---|---|---|
| `/hod/dashboard` | `HodDashboardPage` | `hod` |
| `/admin/dashboard` | `AdminDashboardPage` | `admin` |
| `/faculty/dashboard` | `FacultyDashboardPage` | `faculty` |
| `/students` & `/students/:id` | `StudentManagementPage`, `StudentProfilePage` | `hod`, `admin` (Profile also `faculty`) |
| `/faculty-management`, `/faculty-assignments` | `FacultyManagementPage`, `FacultyAssignmentsPage` | `hod`, `admin` |
| `/my-assignments` | `MyAssignmentsPage` | `faculty` |
| `/academic-entry` | `AcademicEntryPage` | `faculty`, `hod` |
| `/academic-records`, `/analytics`, `/reports` | `AcademicRecordsPage`, `AnalyticsPage`, `ReportsPage` | `hod`, `admin`, `faculty` |
| `/grading-config`, `/submission-review`, `/email-history`, `/audit-logs` | HOD Governance Pages | `hod` |
| `/risk-prediction`, `/interventions` | `RiskPredictionPage`, `InterventionsPage` | `hod`, `faculty` |
| `/demo-data`, `/settings` | `DemoDataPage`, `SettingsPage` | `hod`, `admin` |

*Table 5.1: Application Routes & Role Access Control Matrix*

## 5.3 Student, Faculty & Section-Independent Assignment Modules

- **Student Management (`StudentManagementPage.tsx`):** Supports adding, editing, searching by USN/name, filtering by semester/section, CSV/Excel import with row-level error reporting, export, deactivation, and **permanent deletion** with a confirmation modal and `STUDENT_DELETED` audit log entry.
- **Faculty Provisioning (`FacultyManagementPage.tsx`):** Invokes `create-faculty-account` Edge Function to create Supabase Auth users server-side without storing passwords in database tables.
- **Faculty Assignments (`FacultyAssignmentsPage.tsx`):** Assigns different faculty members independently to Sections A, B, and C for the same subject and semester, blocking duplicate assignments.

## 5.4 Configurable VTU Grading & SGPA/CGPA Calculation Engine

All academic formulas in `src/lib/academicCalc.ts` are pure, unit-tested TypeScript functions. When `gradingConfig.is_verified` is `false`, `calculateSemesterSgpa` returns `{ status: 'pending', sgpa: null, message: 'SGPA calculation pending — grading rules are not configured.' }`.

| Subject Code | Credits ($c_i$) | Marks Obtained | Percentage | Grade Point ($g_i$) | Credit Points ($c_i \times g_i$) |
|---|---|---|---|---|---|
| SUB-301 | 4 | 92 / 100 | 92% | 10 (O) | 40.0 |
| SUB-302 | 3 | 25 / 100 | 25% (Fail) | 0 (F) | 0.0 |
| **Total** | **7** | — | — | **SGPA = 40 / 7** | **5.71** |

*Table 5.2: Worked SGPA Calculation Example (Verified Grading Config)*

## 5.5 Academic Data Entry, Bulk Import & Approval Workflow

`AcademicEntryPage.tsx` allows faculty and HOD to select any Academic Year, Semester (1–8), Section, and Subject, search students by USN or name, and manually enter attendance and marks for every student across all semesters—or bulk import via CSV. Submissions transition through `Draft → Submitted → Approved / Rejected` in `SubmissionReviewPage.tsx`.

## 5.6 Explainable Rule-Based Academic Risk Prediction Engine

| Group | Parameter | Default | Rule / Weight |
|---|---|---|---|
| Category | `excellent_min_cgpa` / `attendance` | `8.5` / `85%` | Requires 0 backlogs |
| Category | `good_min_cgpa` / `attendance` | `7.0` / `75%` | Requires 0 backlogs |
| Category | `average_min_cgpa` / `attendance` | `5.5` / `65%` | Below classifies as `At Risk` |
| Risk | `critical_attendance` / `warning` | `65%` / `75%` | `+30` or `+18` points |
| Risk | `low_sgpa_threshold` / `sgpa_drop` | `6.0` / `0.75` | `+20` (low GPA) or `+15` (drop) |
| Risk | `high_risk_score_min` / `medium` | `60` / `30` | `High Risk` ($\ge 60$), `Medium` ($30\text{–}59$) |

*Table 5.3: Default Configurable Performance Category & Risk Thresholds*

| Factor | Observed Value | Rule Triggered | Score |
|---|---|---|---|
| Attendance | 62% | `< 65%` (Critical Attendance) | +30 |
| Active Backlogs | 2 | `1–2 Backlogs (+15 × 2)` | +30 |
| Effective GPA | 5.80 | `< 6.00` (Low GPA) | +20 |
| SGPA Drop | 7.40 → 5.80 | Drop $\ge 0.75$ | +15 |
| **Total Bounded Score** | — | `min(100, 95)` | **95 / 100 (High Risk)** |

*Table 5.4: Worked Risk Score Computation Example (`riskEngine.ts`)*

## 5.7 Faculty Interventions & In-App Notification System

`InterventionsPage.tsx` tracks 8 intervention types (`Academic Counselling`, `Remedial Classes`, `Attendance Improvement`, `Subject-specific Support`, `Backlog Assistance`, `Assignment Support`, `Performance Monitoring`, `Other`), overdue follow-up alerts, status history (`intervention_history`), and in-app notifications.

## 5.8 Institutional Gmail SMTP Email Delivery & Edge Functions

`supabase/functions/send-assignment-email/index.ts` verifies the caller's JWT and role, prevents duplicate sends via `idempotency_key`, connects to `smtp.gmail.com:465` using encrypted Supabase Secrets, updates `email_notifications` (`Pending → Sent / Failed`), and allows HOD retry in `EmailHistoryPage.tsx`.

## 5.9 Strict Real vs. Demo Data Isolation Architecture

```mermaid
flowchart LR
  Toggle["UI Toggle: Real Data (Default) | Demo Data"] -->|Real| RealDB["is_demo = false\n150 Verified RYMEC Students"]
  Toggle -->|Demo| DemoDB["is_demo = true + demo_batch_id\nSem 1-4 Synthetic Demo Records"]
  RealDB --> PDF1["PDF: Data Source: REAL ACADEMIC DATA"]
  DemoDB --> PDF2["PDF: Data Source: DEMO DATA (SYNTHETIC)"]
```
*Figure 5.1: Strict Real vs. Demo Data Isolation Architecture*

---

<div class="page-break"></div>

# CHAPTER 6: SOFTWARE TESTING & QUALITY ASSURANCE

## 6.1 Testing Methodology & Strategy

SmartEdu was verified across four layers: (1) Automated Node.js unit tests (`node --test`); (2) TypeScript strict compilation and Vite bundling (`npm run build`); (3) Static analysis (`oxlint`); and (4) Live Supabase RLS, Edge Function, and Vercel production deployment verification.

## 6.2 Automated Unit Tests & Comprehensive Test Cases

| # | Test Case Description | Module | Result |
|---|---|---|---|
| 1 | `calculateAttendancePercentage` handles valid, zero, and invalid inputs | `academicCalc.ts` | **PASS** |
| 2 | `calculateSemesterSgpa` returns pending when grading rules are missing or unverified | `academicCalc.ts` | **PASS** |
| 3 | `calculateSemesterSgpa` and `evaluateSubjectResult` work with verified grading config | `academicCalc.ts` | **PASS** |
| 4 | `calculateCumulativeCgpa` ignores unapproved or missing semesters | `academicCalc.ts` | **PASS** |
| 5 | `evaluateSubjectResult` returns pending when marks are missing instead of treating as zero | `academicCalc.ts` | **PASS** |
| 6 | `evaluateStudentAnalytics` classifies Excellent student with 0 backlogs | `riskEngine.ts` | **PASS** |
| 7 | `evaluateStudentAnalytics` identifies High Risk student with low attendance, backlogs, and SGPA drop | `riskEngine.ts` | **PASS** |
| 8 | `evaluateStudentAnalytics` returns Insufficient Academic Data when all metrics are missing | `riskEngine.ts` | **PASS** |

*Table 6.1: Automated Unit Test Cases & Execution Results (`8/8` Passed)*

| Test ID | Scenario | Expected Behavior | Status |
|---|---|---|---|
| `TC-AUTH-01` | HOD / Admin / Faculty Login | Redirects to role-specific dashboard | **PASS** |
| `TC-RLS-01` | Faculty queries unassigned section | PostgreSQL RLS blocks unauthorized rows | **PASS** |
| `TC-RLS-02` | User attempts `profiles.role` update | RLS rejects self-escalation | **PASS** |
| `TC-STU-01` | Permanent Student Delete | Removes row & logs `STUDENT_DELETED` | **PASS** |
| `TC-FAC-01` | Assign same subject to A, B, C | Independent faculty allowed; duplicates blocked | **PASS** |
| `TC-MAIL-01` | Faculty Assignment Email | Sent via Gmail SMTP & logged in `EmailHistory` | **PASS** |
| `TC-ACAD-01` | Manual Marks Entry (Sem 1–8) | Bounds validated; Draft/Submit enforced | **PASS** |
| `TC-DEMO-01` | Real vs. Demo Toggle | Official KPIs & PDFs remain strictly isolated | **PASS** |

*Table 6.2: End-to-End Functional & Security Test Matrix*

## 6.3 Security, Vulnerability & RLS Testing

All sensitive operations execute server-side in Deno Edge Functions or behind PostgreSQL RLS policies. Frontend source files contain only public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values.

## 6.4 Build, Lint & Cross-Browser Verification

| Check | Command | Observed Result |
|---|---|---|
| TypeScript + Production Build | `npm run build` (`tsc -b && vite build`) | Exit 0; chunked assets built in `dist/` |
| Static Lint | `npm run lint` (`oxlint` across 53 files) | **0 errors** (27 non-blocking warnings) |
| Unit Tests | `node --test src/lib/academicCalc.test.ts src/lib/riskEngine.test.ts` | **8 / 8 passed** |

*Table 6.3: Production Build, Lint & Deployment Verification*

---

<div class="page-break"></div>

# CHAPTER 7: RESULTS, PERFORMANCE & DEPLOYMENT TELEMETRY

## 7.1 Visual Interface Showcase & Module Walkthrough

1. **Login & Forgot Password (`/login`):** Validated email/password login with show/hide toggle and role-based redirection.
2. **HOD Dashboard (`/hod/dashboard`):** Live KPIs (`150` Real RYMEC students, Faculty count, Pending Submissions, High-Risk & Interventions) with Real/Demo toggle.
3. **Student Directory & Profile (`/students`, `/students/:id`):** Searchable, paginated directory with CSV/Excel import/export, permanent delete confirmation, and 8-semester academic profile charts.
4. **Academic Data Entry (`/academic-entry`):** Inline section-wide attendance and marks table across Semesters 1–8 with USN/name search.
5. **Performance Analytics & Risk Prediction (`/analytics`, `/risk-prediction`):** Recharts 8-semester SGPA trends, Section A/B/C comparisons, category/risk donut charts, and explainable risk factors.
6. **Reports & Exports (`/reports`):** Institutional PDF, CSV, and Excel reports explicitly labeled `REAL ACADEMIC DATA` or `DEMO DATA (SYNTHETIC)`.

## 7.2 Academic Analytics & Risk Benchmarks

All analytics charts and risk scores aggregate strictly from `is_approved = true` records, preventing draft or unverified marks from distorting department statistics.

## 7.3 Production Cloud Deployment Telemetry

| Service | Resource / Endpoint | Status |
|---|---|---|
| **Vercel Production** | `https://smartedu-mu.vercel.app` | **READY** |
| **GitHub Repository** | `https://github.com/santosh-y/SmartEDU.git` (`main`) | **SYNCED** |
| **Supabase Project** | `axdhgboplvxyjxlkcwbg` (Migrations `0001`–`0012`) | **ACTIVE** |
| **Edge Functions** | `send-assignment-email`, `create-faculty-account` | **DEPLOYED** |

*Table 7.1: Production Cloud Deployment Telemetry (Vercel & Supabase)*

---

<div class="page-break"></div>

# CHAPTER 8: CONCLUSION & FUTURE ENHANCEMENTS

## 8.1 Concluding Remarks

**SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System** successfully delivers a secure, cloud-native academic governance platform for RYMEC’s Department of Computer Science and Engineering. By integrating PostgreSQL Row Level Security, configurable VTU grading rules, Draft-to-Approval marks workflows, automated Gmail SMTP faculty notifications, explainable risk prediction, closed-loop faculty interventions, and strict Real vs. Demo data isolation, SmartEdu transforms fragmented academic registers into an actionable early-warning system.

## 8.2 Future Scope & Proposed Enhancements

1. **Supervised Machine Learning Models:** Once multi-year approved cohorts accumulate, train and cross-validate logistic regression or gradient-boosted classifiers alongside the explainable rule engine.
2. **Student & Parent Portal:** Read-only authenticated portal for students and parents to view approved attendance, SGPA/CGPA progress, and scheduled counselling sessions.
3. **Automated VTU Result PDF Ingestion:** OCR/PDF parser to cross-verify external university marks automatically.

---

# REFERENCES & BIBLIOGRAPHY

1. Visvesvaraya Technological University (VTU), *2022 Scheme Academic Regulations & CBCS Evaluation Guidelines*, Belagavi, Karnataka.
2. React Team, *React 19 Documentation*, https://react.dev.
3. Microsoft Corporation, *TypeScript Handbook*, https://www.typescriptlang.org/docs.
4. Supabase Inc., *PostgreSQL Row Level Security, GoTrue Auth, and Deno Edge Functions*, https://supabase.com/docs.
5. Recharts Contributors, *Composable Charting Library for React*, https://recharts.org.
6. jsPDF & AutoTable Teams, *Client-Side PDF Generation*, https://github.com/parallax/jsPDF.
7. SheetJS LLC, *SheetJS Community Edition (XLSX)*, https://sheetjs.com.
8. Vercel Inc., *Vite & Vercel Deployment Documentation*, https://vercel.com/docs.

---

# APPENDIX A: SUPABASE EDGE FUNCTIONS & API SPECIFICATION

| Edge Function | Method | Auth Requirement | Purpose |
|---|---|---|---|
| `create-faculty-account` | `POST` | Bearer JWT (`hod` or `admin`) | Creates Supabase Auth user + `profiles` + `faculty` record server-side |
| `send-assignment-email` | `POST` | Bearer JWT (`hod` or `admin`) | Dispatches faculty assignment email via Gmail SMTP TLS 465 with idempotency |

---

# APPENDIX B: DATABASE SQL SCHEMA DDL & RLS POLICIES

```sql
-- Representative PostgreSQL RLS Helper & Policy (0003_phase3_rbac_hardening.sql)
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- Faculty access scoped strictly to assigned subjects, semesters & sections
CREATE POLICY "faculty_scoped_subject_records" ON public.student_subject_records
  FOR ALL USING (
    public.get_user_role() = 'hod'
    OR EXISTS (
      SELECT 1 FROM public.faculty_assignments fa
      JOIN public.faculty f ON f.id = fa.faculty_id
      WHERE f.profile_id = auth.uid()
        AND fa.subject_id = student_subject_records.subject_id
        AND fa.section_id = student_subject_records.section_id
        AND fa.semester_id = student_subject_records.semester_id
    )
  );
```
