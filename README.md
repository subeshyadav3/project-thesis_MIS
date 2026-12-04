<div align="center">

<img src="https://img.shields.io/badge/Status-Final%20Release-success?style=flat-square" alt="Status"/>
<img src="https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react" alt="React"/>
<img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite" alt="Vite"/>
<img src="https://img.shields.io/badge/Node.js-18.x-339933?style=flat-square&logo=nodedotjs" alt="Node.js"/>
<img src="https://img.shields.io/badge/FastAPI-Python-009688?style=flat-square&logo=fastapi" alt="FastAPI"/>
<img src="https://img.shields.io/badge/PostgreSQL-16.x-4169E1?style=flat-square&logo=postgresql" alt="PostgreSQL"/>
<img src="https://img.shields.io/badge/Prisma-5.x-2D3748?style=flat-square&logo=prisma" alt="Prisma"/>

<br/>

# 🎓 Thesis & Project Management System (TPMS)

### Department of Electronics & Computer Engineering (DOECE)
### Pulchowk Campus — Institute of Engineering, Tribhuvan University

**A comprehensive, role-aware academic management platform designed to automate and govern the complete lifecycle of Bachelor projects (Minor/Major) and Master theses — from announcement publishing, team formation, and supervisor allocations to multi-stage defense evaluations, conflict-of-interest prevention, and official PDF grade sheet generation.**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Architectural Highlights](#-key-architectural-highlights)
- [Core Features & Modules](#-core-features--modules)
  - [1. Program Scoping & Degree Isolation](#1-program-scoping--degree-isolation)
  - [2. Bachelor Project Lifecycle (Minor / Major)](#2-bachelor-project-lifecycle-minor--major)
  - [3. Master Thesis Lifecycle](#3-master-thesis-lifecycle)
  - [4. Form Responses Matrix & Inline Finalization](#4-form-responses-matrix--inline-finalization)
  - [5. Cross-Role Faculty Utilization & Conflict-of-Interest Guard](#5-cross-role-faculty-utilization--conflict-of-interest-guard)
  - [6. Multi-Project Engagement Prevention](#6-multi-project-engagement-prevention)
  - [7. Bulk Excel Import with Anomaly Detection](#7-bulk-excel-import-with-anomaly-detection)
  - [8. Evaluation & Defense Rubrics](#8-evaluation--defense-rubrics)
  - [9. Automated PDF Generation & Printing](#9-automated-pdf-generation--printing)
  - [10. Program-Scoped Audit Trail](#10-program-scoped-audit-trail)
  - [11. Email Policy Enforcement](#11-email-policy-enforcement)
  - [12. AI Document Assistant & Semantic Similarity](#12-ai-document-assistant--semantic-similarity)
  - [13. Responsive Mobile UI, Dark Mode & Quick Search](#13-responsive-mobile-ui-dark-mode--quick-search)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Database Setup & Seeding](#database-setup--seeding)
  - [Running Locally](#running-locally)
  - [Verification & Tests](#verification--tests)
- [User Roles & Default Test Credentials](#-user-roles--default-test-credentials)
- [Changing the Student Email Format](#-changing-the-student-email-format)
- [API Route Reference](#-api-route-reference)
- [Project Directory Structure](#-project-directory-structure)
- [License](#-license)

---

## 📖 Overview

The **Thesis & Project Management System (TPMS)** modernizes academic administration for the **Department of Electronics and Computer Engineering (DOECE)** at Pulchowk Campus, IOE.

It provides a unified, real-time platform across **6 degree programs**:
- **Bachelor Programs**: Computer Engineering (**BCT**), Electronics, Communication & Information Engineering (**BEI**).
- **Master Programs**: Computer Systems & Knowledge Engineering (**MSCSK**), Information & Communication Engineering (**MSICE**), Data Science & Analytics (**MSDSA**), Network & Cyber Security (**MSNCS**).

---

## 🌟 Key Architectural Highlights

```mermaid
graph TD
    A[Coordinator Announcement] -->|allowGroupFormation: true| B[Bachelor Group Formation / Proposal PDF]
    A -->|formEnabled: true| C[Master Thesis Proposal Form]
    
    B --> D[Bachelor ProjectGroup: Max 4 Students]
    C --> E[Master Thesis: 1 Student]
    
    D --> F[Coordinator Responses Matrix: Deduplicated 1 Row/Group]
    E --> F
    
    F -->|Finalize Group| G[Active ProjectGroup: /coordinator/project/group/:id]
    F -->|Finalize Thesis| H[Active Thesis: /coordinator/project/thesis/:id]
    
    G --> I[Evaluation Scheme: MINOR 50 / MAJOR 100]
    H --> J[Evaluation Scheme: MASTER 300]
```

- **Global Engagement Guard**: Enforces database-wide constraints ensuring a student can never be part of multiple active project groups or theses simultaneously.
- **Form Responses Matrix Deduplication**: Group submissions display as a single consolidated row with all members, supervisor matching, and cluster assignments.
- **Capability-Based Multi-Role Faculty**: Enables teachers to supervise their assigned students and act as internal/external examiners for other colleagues' projects under a single university account.
- **Automated Conflict-of-Interest Filter**: Prevents a teacher from being assigned as the examiner on a project they already supervise.
- **Research Cluster Integration**: Full lifecycle tracking across specialized research clusters (`AIML`, `IPCV`, `ANLP`, `NTS`, `EDMES`, `ACOM`, `EII`, etc.).
- **Program-Scoped Audit Trail**: Every audit event is tagged with the program it belongs to; coordinators see only their own program's audit history.
- **Bulk Evaluation PDF Export**: Select any set of groups or theses and download a single combined PDF of official evaluation sheets.

---

## 🚀 Core Features & Modules

### 1. Program Scoping & Degree Isolation
- **Bachelor Coordinators**: Strictly scoped to their own department program (e.g., BCT coordinator only oversees BCT projects).
- **Master Coordinators**: Department-level cross-program coordination across all Master specializations.
- **DegreeGuard Component**: Protects frontend routes against cross-degree navigation.
- **Scoped Dashboards & Queues**: Coordinator dashboard stats and pending/late proposal queues are restricted to the coordinator's own program.

### 2. Bachelor Project Lifecycle (`MINOR` / `MAJOR`)
- **Team Size**: 1 to 4 students from the same academic program.
- **Compulsory Proposal PDF**: Required during team formation.
- **Member Management**: Coordinators can add or remove members with live auto-complete search and 4-member limit enforcement.
- **Defense Milestones**: Proposal Defense, Mid-Term Defense, and Final Defense with Internal Examiner evaluation.

### 3. Master Thesis Lifecycle
- **Single-Student Model**: 1 student per thesis.
- **Dual External Examiners**:
  - `externalMidTermId`: External examiner for Literature Review and Methodology Defense.
  - `externalFinalId`: External examiner for Final Defense, Report Quality, and Viva.
- **Cross-Program Supervision**: Allows faculty across the department to supervise Master theses in allied specializations.

### 4. Form Responses Matrix & Inline Finalization
- **Group Deduplication**: Bachelor groups display as 1 unified row instead of duplicate rows per student.
- **1-Click Fuzzy Matching**: Matches student supervisor preferences to active faculty members.
- **Inline Editing**: Live editing of Project Title, Research Cluster, Remarks, and Supervisor.
- **Automatic Lifecycle Activation**: Finalization generates default evaluation criteria, approves proposal documents, and links to project management views.

### 5. Cross-Role Faculty Utilization & Conflict-of-Interest Guard
- Faculty members can serve as **Coordinator**, **Supervisor**, and **Examiner** on different projects without separate accounts.
- **Conflict Prevention**: Examiner dropdowns automatically exclude the project's assigned supervisor.
- **Examinations Hub**: Dedicated navigation for faculty to review assigned peer projects.

### 6. Multi-Project Engagement Prevention
- Integrated `engagementGuard` prevents:
  - Inviting students already in an active project.
  - Accepting an invitation if engaged in another project.
  - Submitting duplicate group forms.
  - Adding active students during coordinator manual creation.

### 7. Bulk Excel Import with Anomaly Detection
- **Templates**: Standardized templates with optional `Cluster` column (`bachelor_upload_template.xlsx` and `master_upload_template.xlsx`).
- **Anomaly Detection**: Flags intra-file duplicates, students already engaged in the database, and unassigned faculty before database insertion.

### 8. Evaluation & Defense Rubrics

| Degree / Project Type | Total Marks | Evaluator Breakdown |
| :--- | :--- | :--- |
| **Minor Project** | **50 Marks** | Supervisor (25), Proposal Defense (5), Mid-Term Defense (5), Final Defense (5), Internal Examiner (10) |
| **Major Project** | **100 Marks** | Supervisor (50), Proposal Defense (10), Mid-Term Defense (10), Final Defense (10), Internal Examiner (20) |
| **Master Thesis** | **300 Marks** | Supervisor (100 Marks / 5 criteria), External Mid-Term (100 Marks / 5 criteria), External Final (100 Marks / 5 criteria) |

### 9. Automated PDF Generation & Printing
- Official A4 grade sheets branded for **Institute of Engineering, Pulchowk Campus**.
- Automatic number-to-words mark conversion, student rosters, supervisor/examiner designations, and signature panels.
- **Bulk Download**: Select multiple groups or theses and export one combined PDF — each evaluation sheet is page-separated and filtered to the caller's access scope.

### 10. Program-Scoped Audit Trail
- **Automatic Program Tagging**: Every audit entry is resolved to the program it belongs to — by item (Thesis/Group/Proposal/Evaluation), by user, by failed-login email, or by the performer.
- **Coordinator Scoping**: Coordinators only see audit logs for their own program; department/system-level events remain visible to the Maintainer.
- **Document View Tracking**: Staff (coordinator/supervisor/examiner) downloads of proposal PDFs are recorded as `VIEW` events on the audit trail.
- **UI**: The Audit Log page shows the owning Program for each entry.

### 11. Email Policy Enforcement
- **Students**: Emails are always auto-generated as `{rollNumber}@pcampus.edu.np` — any typed email is ignored on create, update, and bulk import.
- **Coordinators / Supervisors / External Examiners**: Emails must end with `@pcampus.edu.np` (local part is free-form, e.g. `ram.yadav@pcampus.edu.np`); other domains are rejected.
- See [Changing the Student Email Format](#-changing-the-student-email-format) to customize the student format.

### 12. AI Document Assistant & Semantic Similarity (`ai_chatbot`)
- **Automated Pipeline**: Background analysis triggered on proposal upload (`POST /api/ai/analyze`) via PyMuPDF text extraction, sliding-window chunking, local `BAAI/bge-small-en-v1.5` embeddings, and ChromaDB indexing.
- **SSE Streaming Review**: Live streaming summarization (`POST /api/ai/summarize/stream`) and rubric-guided AI scoring (`POST /api/ai/evaluate/stream`) powered by Groq with automatic NVIDIA fallback.
- **RAG Q&A & Similarity**: Context-grounded document chat (`POST /api/ai/chat`, `/chat/stream`) and cross-proposal vector similarity matching scoped by department or institution.

### 13. Responsive Mobile UI, Dark Mode & Quick Search
- **Mobile-First Navigation**: Off-canvas slide-over sidebar drawer, bottom-sheet modals, responsive split layouts, and touch-safe table scrolling across phones (`360px+`), tablets, and desktops.
- **Theme & Productivity**: Persistent Light/Dark mode toggle, BS/AD dual Nepali date support (`nepali-date-converter`), and `Ctrl+K` Command Palette for cross-entity search.

---

## 🛠 Tech Stack

### Frontend
- **React 18** (Functional components, custom hooks, context providers)
- **Vite 5** (Fast HMR & optimized production bundling)
- **React Router v6** (Role-guarded client-side routing)
- **Tailwind CSS v4 & CSS Variables Design System** (Light/Dark theme tokens, responsive layouts)
- **Axios** (HTTP client with cookie/auth interceptors)
- **Recharts, Lucide React & Material Symbols** (Analytics charts, icons, Inter & DM Sans fonts)
- **nepali-date-converter** (Bikram Sambat / Gregorian dual date support)

### Backend
- **Node.js & Express** (RESTful API architecture)
- **PostgreSQL 16** (Relational database)
- **Prisma 5 ORM** (Type-safe schema, migrations, transactions)
- **JWT, HTTP-only Cookies & bcryptjs** (Secure authentication & session management)
- **Puppeteer / PDFKit** (Server-side PDF grade sheet & document generation)
- **Multer & xlsx (SheetJS)** (Document storage, Excel templates & bulk parsing)
- **Nodemailer** (Email notifications & password reset flows)

### AI Microservice (`ai_chatbot/`)
- **Python 3 & FastAPI / Uvicorn** (Async REST & SSE streaming microservice on port `8001`)
- **PyMuPDF (`fitz`)** (PDF text extraction & cleaning)
- **Sentence-Transformers (`BAAI/bge-small-en-v1.5`) & ChromaDB** (Local embeddings & vector retrieval)
- **Groq & NVIDIA NIM APIs** (Primary/fallback LLM inference)
- **SQLAlchemy (async) + asyncpg** (Analysis persistence in PostgreSQL)

---

## 🏗 System Architecture

<div align="center">
  <img src="docs/report/Images/fig_architecture.jpg" alt="TPMS 3-Tier System Architecture Diagram" width="820"/>
</div>

<br/>

```
┌─────────────────────────────────────────────────────────────┐
│               React 18 + Vite (Frontend :3000)              │
│  /maintainer/*  /coordinator/*  /supervisor/*  /student/*   │
└──────────────────────────────┬──────────────────────────────┘
                               │ REST API (Bearer JWT)
┌──────────────────────────────▼──────────────────────────────┐
│                Express.js REST API (:5000)                  │
│  ├── /api/auth               ├── /api/groups                │
│  ├── /api/announcements      ├── /api/theses                │
│  ├── /api/student-groups     ├── /api/evaluations           │
│  ├── /api/users              ├── /api/print                 │
│  ├── /api/external-examiners ├── /api/proposals             │
│  └── /api/ai (proxy)         └── /api/notifications         │
└──────────────────────────────┬──────────────────────────────┘
                               │ Prisma ORM 5
┌──────────────────────────────▼──────────────────────────────┐
│                     PostgreSQL 16 Database                  │
│  User • Department • Program • ProjectGroup • GroupMember   │
│  Thesis • Proposal • EvaluationComponent • Evaluation       │
│  ExaminerAssignment • GroupInvitation • FormResponse        │
│  AuditLog • Announcement • Recommendation • Document        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📸 Screenshots

### Coordinator Portal & Administration

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/dashboard.png" alt="Coordinator Dashboard"/><br/>
      <sub><b>Coordinator Dashboard</b> — Program KPIs, status distribution, and action queue</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/project_menu.png" alt="Bachelor Projects Management"/><br/>
      <sub><b>Bachelor Projects Directory</b> — Multi-filter toolbar, status tracking, and bulk Excel upload</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/announcement.png" alt="Announcements & Group Formation Calls"/><br/>
      <sub><b>Announcements &amp; Group Calls</b> — Dual BS/AD scheduling and dynamic proposal forms</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/evaluation_teacher.png" alt="Evaluation & Rubric Grading"/><br/>
      <sub><b>Project Evaluation &amp; Grading</b> — Milestone scoring across defense phases and grand totals</sub>
    </td>
  </tr>
</table>

### Official PDF Generation & Student Portal

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/pdf_viewer.png" alt="Evaluation Review & PDF Preview"/><br/>
      <sub><b>Live Evaluation Review &amp; IOE PDF Sheet</b> — Side-by-side mark editing and print-ready A4 output</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/student_dashboard.png" alt="Student Dashboard"/><br/>
      <sub><b>Student Dashboard</b> — Active project overview, status badges, and notification inbox</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/group_formation.png" alt="Group Formation & Proposal Upload"/><br/>
      <sub><b>Group Formation &amp; Proposal Upload</b> — Team member invitations and compulsory PDF upload</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/student_project.png" alt="Student Project Details & Milestones"/><br/>
      <sub><b>Student Assignment View</b> — Supervisor/examiner roster, team members, and milestone progress</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="docs/screenshots/document_submission.png" alt="Staged Document Submissions" width="760"/><br/>
      <sub><b>Staged Document Submissions</b> — Proposal, Mid-Term, and Final report uploads with supervisor feedback</sub>
    </td>
  </tr>
</table>

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **PostgreSQL** ≥ 14.x
- **Python** ≥ 3.10 (for the `ai_chatbot` service)
- **Chromium / Google Chrome** (for PDF generation via Puppeteer)

### Installation

```bash
# 1. Clone repository
git clone https://github.com/subeshyadav3/project-thesis_MIS.git
cd project-thesis_MIS

# 2. Install backend dependencies
cd backend
npm install

# 3. Install frontend dependencies
cd ../frontend
npm install

# 4. Install AI chatbot dependencies (optional if using AI assistant features)
cd ..
python -m venv ai_chatbot/.venv
source ai_chatbot/.venv/bin/activate
pip install -r ai_chatbot/requirements.txt
```

### Environment Configuration

Copy the `.env.example` templates in each service and fill in your local values:

- **`backend/.env`** (from `backend/.env.example`):
  - `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT=5000`, `FRONTEND_URL="http://localhost:3000"`
  - Optional SMTP settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`)
  - AI service bridge (`AI_CHATBOT_URL="http://localhost:8001"`, `AI_SERVICE_URL="http://localhost:8001"`)
- **`frontend/.env`** (from `frontend/.env.example`):
  - `VITE_API_URL=/api` (uses Vite dev proxy to `http://localhost:5000`)
- **`ai_chatbot/.env`** (from `ai_chatbot/.env.example`):
  - `BACKEND_BASE_URL=http://localhost:5000`, `DATABASE_URL`, `LLM_PROVIDER=groq`, `GROQ_API_KEY`, `NVIDIA_API_KEY`

### Database Setup & Seeding

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Apply Database Migrations
npx prisma migrate dev --name init

# Seed Database with sample DOECE users & programs
npm run prisma:seed

# Generate sample Excel upload templates
node scripts/generate-samples.js
```

### Running Locally

```bash
# Terminal 1: Start Backend API (port 5000)
cd backend
npm run dev

# Terminal 2: Start Frontend Application (port 3000)
cd frontend
npm run dev

# Terminal 3: Start AI Chatbot Microservice (port 8001)
source ai_chatbot/.venv/bin/activate
uvicorn ai_chatbot.main:app --port 8001 --reload
```

Open your browser at **`http://localhost:3000`**.

### Verification & Tests

```bash
# Frontend production build check
cd frontend && npm run build

# Backend Excel template verification
node backend/tests/testExcelTemplates.js

# Backend comprehensive database & seed verification (requires running seeded PostgreSQL)
cd backend && node tests/runAllTests.js

# AI Chatbot pipeline smoke tests
ai_chatbot/.venv/bin/python ai_chatbot/tests/test_pipeline.py
```

---

## 👥 User Roles & Default Test Credentials

All seeded test accounts use the password: **`subesh`**

### 1. Administration & Program Coordinators
| Role | Email | Name | Scope / Department |
| :--- | :--- | :--- | :--- |
| **Maintainer** | `maintainer@pcampus.edu.np` | Subesh Gaming | Full Department Administration |
| **BCT Coordinator** | `bct.coordinator@pcampus.edu.np` | Ram Prasad | Bachelor in Computer Engineering |
| **BEI Coordinator** | `bei.coordinator@pcampus.edu.np` | Sita Devi | Bachelor in Electronics & Info Engineering |
| **MSDSA Coordinator** | `msdsa.coordinator@pcampus.edu.np` | Gopal Adhikari | MSc in Data Science and Analytics |
| **MSNCS Coordinator** | `msncs.coordinator@pcampus.edu.np` | Anil Thapa | MSc in Network and Cyber Security |
| **MSICE Coordinator** | `msice.coordinator@pcampus.edu.np` | Pooja Sharma | MSc in Information & Communication Eng. |
| **MSCSK Coordinator** | `mscsk.coordinator@pcampus.edu.np` | Meera Joshi | MSc in Computer Science & Knowledge Eng. |

### 2. Faculty Supervisors & External Examiners
| Role | Email | Name | Designation |
| :--- | :--- | :--- | :--- |
| **Faculty / Supervisor** | `prabesh.bhattarai@pcampus.edu.np` | Prabesh Bhattarai | Assoc. Prof. Dr. |
| **Faculty / Supervisor** | `ramesh.sharma@pcampus.edu.np` | Ramesh Sharma | Assoc. Prof. |
| **Faculty / Supervisor** | `anita.gurung@pcampus.edu.np` | Anita Gurung | Asst. Prof. Dr. |
| **Faculty / Supervisor** | `bishnu.tamang@pcampus.edu.np` | Bishnu Tamang | Asst. Prof. |
| **Faculty / Supervisor** | `sagar.acharya@pcampus.edu.np` | Sagar Acharya | Prof. Dr. |
| **Faculty / Supervisor** | `maya.khadka@pcampus.edu.np` | Maya Khadka | Asst. Prof. Dr. |
| **External Examiner** | `hari.adhikari@pcampus.edu.np` | Hari Adhikari | Prof. Dr. |
| **External Examiner** | `suman.bhattarai@pcampus.edu.np` | Suman Bhattarai | Assoc. Prof. Dr. |
| **External Examiner** | `rita.sharma@pcampus.edu.np` | Rita Sharma | Asst. Prof. Dr. |
| **External Examiner** | `kiran.mainali@pcampus.edu.np` | Kiran Mainali | Prof. Dr. |

### 3. Master Students (M.Sc. Theses & Projects)
| Program | Email | Roll Number | Batch | Assigned Type | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **MSNCS** | `subeshgaming@gmail.com` | `082MSNCS01` | 2082 | **Master Project** | **ACTIVE** (Testing Email) |
| **MSDSA** | `079msdsa01@pcampus.edu.np` | `079MSDSA01` | 2079 | **Master Thesis** | **COMPLETED** (300/300 evaluated) |
| **MSDSA** | `080msdsa01@pcampus.edu.np` | `080MSDSA01` | 2080 | **Master Thesis** | **ACTIVE** |
| **MSDSA** | `080msdsa02@pcampus.edu.np` | `080MSDSA02` | 2080 | **Master Project** | **ACTIVE** |
| **MSNCS** | `079msncs02@pcampus.edu.np` | `079MSNCS02` | 2079 | **Master Project** | **COMPLETED** (100/100 evaluated) |
| **MSNCS** | `080msncs01@pcampus.edu.np` | `080MSNCS01` | 2080 | **Master Thesis** | **ACTIVE** |
| **MSNCS** | `080msncs02@pcampus.edu.np` | `080MSNCS02` | 2080 | **Master Project** | **ACTIVE** |
| **MSICE** | `080msice01@pcampus.edu.np` | `080MSICE01` | 2080 | **Master Thesis** | **ACTIVE** |
| **MSICE** | `080msice02@pcampus.edu.np` | `080MSICE02` | 2080 | **Master Project** | **ACTIVE** |
| **MSCSK** | `080mscsk01@pcampus.edu.np` | `080MSCSK01` | 2080 | **Master Thesis** | **ACTIVE** |
| **MSCSK** | `080mscsk02@pcampus.edu.np` | `080MSCSK02` | 2080 | **Master Project** | **ACTIVE** |

### 4. Bachelor Students (B.E. Projects)
| Program | Email | Roll Number | Batch | Assigned Type | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BCT** | `079bct001@pcampus.edu.np` | `079BCT001` | 2079 | **Major Project** | **COMPLETED** |
| **BCT** | `080bct001@pcampus.edu.np` | `080BCT001` | 2080 | **Major Project** | **ACTIVE** |
| **BCT** | `080bct004@pcampus.edu.np` | `080BCT004` | 2080 | **Minor Project** | **ACTIVE** |
| **BCT** | `081bct001@pcampus.edu.np` | `081BCT001` | 2081 | **Minor Project** | **ACTIVE** |
| **BEI** | `079bei001@pcampus.edu.np` | `079BEI001` | 2079 | **Minor Project** | **ACTIVE** |
| **BEI** | `080bei001@pcampus.edu.np` | `080BEI001` | 2080 | **Minor Project** | **ACTIVE** |
| **BEI** | `081bei001@pcampus.edu.np` | `081BEI001` | 2081 | **Minor Project** | **ACTIVE** |

---

## 🔧 Changing the Student Email Format

Student emails are **always auto-generated from the roll number** — any email typed in the UI/import is ignored. The default format is:

```
{rollNumber}@pcampus.edu.np
```

Example: `080BCT001` → `080bct001@pcampus.edu.np`

### Where the format is defined

Each location has a `// ── STUDENT EMAIL FORMAT` comment marking the exact line to edit:

| File | Location | Flow |
| :--- | :--- | :--- |
| `backend/src/controllers/userController.js` | `createUser` (~line 105) | Manual user creation (maintainer/coordinator) |
| `backend/src/controllers/userController.js` | `updateUser` (~line 237) | Editing an existing student |
| `backend/src/controllers/userController.js` | `bulkCreateUsers` (~line 499) | `/api/users/bulk` JSON import |
| `backend/src/controllers/userController.js` | `bulkImportUsersExcel` (~line 643) | `/api/users/bulk-import` Excel import |
| `backend/src/controllers/groupController.js` | line 129 & 558 | Group formation / bulk groups |
| `backend/src/controllers/thesisController.js` | line 459 | Master thesis bulk import (auto-creates students) |

### Changing it to `{rollNumber}.{firstName}@pcampus.edu.np`

At each site, replace the current line with:

```js
email = `${rollNumber.toLowerCase()}.${(firstName || '').toLowerCase().replace(/[^a-z]/g, '')}@pcampus.edu.np`;
```

- The roll may be typed in **any case**; it is lowercased for consistency.
- Non-letter characters in the first name are stripped (`Ram` → `ram`).

Validation regex for that format:

```
/^[a-z0-9]+\.[a-z]+@pcampus\.edu\.np$/i
```

Example: roll `080BCT001` + first name `Ram` → `080bct001.ram@pcampus.edu.np`

### ⚠️ Keep lookups in sync

`groupController.js` looks up students by constructing the same email string. If you change the format in `userController.js`, also update the matching lines in `groupController.js` and `thesisController.js` (see table above), otherwise student lookups / auto-creates will break.

Existing users already in the database keep their old email — update them manually (or via SQL) if existing students must use the new format.

---

## 📡 API Route Reference

| Module | Route Prefix | Key Capabilities |
| :--- | :--- | :--- |
| **Authentication** | `/api/auth` | Login, current user session, password reset |
| **Announcements** | `/api/announcements` | Notice publishing, dynamic forms, responses matrix, finalize, delete |
| **Student Groups** | `/api/student-groups` | Self-service group formation, invitations, join open groups, proposals |
| **Bachelor Groups** | `/api/groups` | Coordinator group management, member add/remove, bulk Excel import |
| **Master Theses** | `/api/theses` | Master thesis management, dual external examiner allocation, bulk import |
| **Evaluations** | `/api/evaluations` | Component criteria grading, defense marks entry, summary computation |
| **Examinations** | `/api/external-examiners` | Assigned groups/theses review for internal and external examiners |
| **PDF & Export** | `/api/print` | University evaluation sheet PDF generation, Excel grade sheet export, bulk PDF download (`POST /bulk-pdf`) |
| **User Directory** | `/api/users` | Student, supervisor, and examiner directory management, program-scoped audit logs (`GET /audit-logs`), bulk Excel import |
| **Departments** | `/api/departments` | Department and degree program management |
| **Notifications** | `/api/notifications` | In-app notification inbox, unread counts, mark-read endpoints |
| **AI Assistant** | `/api/ai` | Proposal summarization, rubric evaluation, RAG Q&A streaming, semantic similarity |

---

## 📁 Project Directory Structure

```
se/
├── ai_chatbot/
│   ├── app/                         # FastAPI routes & dependencies
│   ├── core/                        # PDF processor, embeddings, ChromaDB, Groq/NVIDIA LLM
│   ├── models/                      # Pydantic schemas & SQLAlchemy async models
│   ├── tests/                       # AI pipeline smoke tests
│   ├── main.py                      # FastAPI entrypoint (port 8001)
│   └── requirements.txt
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma            # PostgreSQL relational schema
│   │   ├── seed.js                  # Database seeder
│   │   └── migrations/              # Prisma migration history
│   ├── src/
│   │   ├── index.js                 # Express server bootstrap (port 5000)
│   │   ├── controllers/             # REST API controllers (auth, groups, theses, AI proxy)
│   │   ├── routes/                  # Express route definitions
│   │   ├── middleware/              # Authentication & authorization guards
│   │   ├── services/                # Notification, audit, engagement & PDF services
│   │   ├── config/                  # Evaluation rubrics & batch calculations
│   │   └── utils/                   # Prisma client & coordinator scoping helpers
│   ├── excel-templates/             # Pre-built Excel import templates (.xlsx)
│   ├── scripts/                     # Sample data and template generators
│   ├── tests/                       # Automated database, route & Excel test suites
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                  # Main router with role-based private routes
│   │   ├── App.css                  # Design tokens, dark mode & responsive mobile styles
│   │   ├── components/              # AuthShell, Sidebar, AppLayout, CommandPalette, AiAssistantModal
│   │   ├── pages/
│   │   │   ├── coordinator/         # BachelorProjects, MasterThesis, Announcements, Matrix
│   │   │   ├── supervisor/          # SupervisedProjects, SupervisedTheses, ProjectDetail
│   │   │   ├── student/             # Groups, Theses, Submissions, Assignment
│   │   │   ├── external/            # EvaluationsList, ExternalEvaluationPage
│   │   │   └── maintainer/          # UserManagement, DepartmentManagement, FileAudit
│   │   ├── services/                # Axios API instance with interceptors
│   │   └── utils/                   # Nepali dual date & formatting helpers
│   ├── public/                      # Static assets & downloadable Excel templates
│   ├── vite.config.js               # Vite dev server (port 3000) & /api proxy
│   └── package.json
│
├── docs/
│   ├── screenshots/                 # Application UI screenshots for documentation
│   └── report/Images/               # Architecture, DFD, ER, and UML diagrams
│
├── TEST_SHOWCASE_README.md          # End-to-end demo & showcase walkthrough
└── README.md
```

---

## 📄 License

Developed for the academic and administrative workflows of the **Department of Electronics and Computer Engineering (DOECE)**, Pulchowk Campus, Institute of Engineering, Tribhuvan University.

<div align="center">
  <sub>Thesis & Project Management System (TPMS) © 2026</sub>
</div>
