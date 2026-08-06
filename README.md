# Project LOOP — AI Customer-Feedback Intelligence Platform

> **"Close the loop on customer feedback."**  
> Project LOOP is a corporate-grade multi-tenant SaaS platform that ingests customer feedback across multiple channels, automatically classifies sentiment and themes with AI, detects volume trend spikes, powers retrieval-grounded Q&A (Ask LOOP), and generates Voice-of-Customer (VoC) executive reports with PDF export.

---

## 📑 Table of Contents
1. [Project Description](#-1-project-description)
2. [Tech Stack](#-2-tech-stack)
3. [Local Setup Steps](#-3-local-setup-steps)
4. [Environment Variables](#-4-environment-variables)
5. [Database & Seed Commands](#-5-database--seed-commands)
6. [Architecture Summary](#-6-architecture-summary)
7. [Screenshots & App Walkthrough](#-7-screenshots--app-walkthrough)

---

## 🎯 1. Project Description

Project LOOP addresses the challenge of managing unorganized, multi-channel customer feedback for modern product and customer support teams. By consolidating customer feedback from Zendesk, App Store reviews, NPS surveys, sales notes, and community posts, Project LOOP converts raw user noise into actionable business intelligence.

### 🌟 Key Highlights & Modules:
- **Multi-Tenant Isolation & RBAC**: Strict workspace boundary isolation (`workspaceId`) with 3 distinct access roles (**ADMIN**, **ANALYST**, **VIEWER**).
- **Feedback Ingestion & Inbox Triage**: Support for single manual entry, bulk CSV file uploads, and simulated 1-click channel syncs with paginated server-side filtering.
- **Analytics Dashboard**: Real-time KPI stats cards and interactive Recharts visualizations (sentiment donut chart, volume trends over time, top themes breakdown).
- **AI Auto-Classification (AI1)**: Automatic sentiment tagging (`POS`/`NEU`/`NEG`), confidence scores (-1.0 to 1.0), theme categorization, and rationale reasoning.
- **Theme Clustering & Trend Spikes (AI2)**: Algorithmic grouping of feedback, 7-day vs previous period growth tracking, and spike notifications.
- **Ask LOOP Grounded Q&A (AI3)**: Retrieval-Augmented Generation (RAG) using semantic TF-IDF vector embeddings over feedback with mandatory source ID citations (`[Source ID: ...]`).
- **Voice of Customer (VoC) Executive Reports (AI4)**: Automated synthesis of top complaints, feature requests, sentiment shifts, verbatim quotes, and 1-click PDF export via `jspdf` + `html2canvas`.

---

## 🛠️ 2. Tech Stack

| Category | Technology | Usage / Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 14 (App Router)** | Full-stack React framework with server and client components |
| **Language** | **TypeScript 5.x** | End-to-end type safety across components, API routes, and DB schema |
| **Styling & UI** | **Tailwind CSS + Lucide Icons** | Glassmorphism aesthetic, responsive dark mode design system |
| **Database & ORM** | **Prisma ORM + SQLite / PostgreSQL** | Database modeling, schema migrations, type-safe queries |
| **Authentication** | **NextAuth.js (v4)** | JWT session handling, credentials provider, server-side RBAC protection |
| **AI & LLM Engine** | **Anthropic Claude API + Local Fallback** | AI classification, semantic Q&A RAG grounding, VoC synthesis |
| **Data Visualization** | **Recharts** | Area charts, Donut charts, and Horizontal Bar charts |
| **PDF Generation** | **jsPDF + html2canvas** | Executive report rendering and downloadable PDF exports |
| **Data Parsing** | **PapaParse** | CSV parsing and bulk data ingestion validation |

---

## ⚡ 3. Local Setup Steps

Follow these step-by-step instructions to clone, configure, and run Project LOOP on your local machine:

### Prerequisites:
- **Node.js**: v18.0.0 or higher
- **npm** or **npx**
- **Git**

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/feedback-intelligence.git
cd feedback-intelligence
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root folder (or copy `.env.example`):
```bash
cp .env.example .env
```

### Step 4: Setup Database & Seed Data
Generate Prisma Client, push schema to SQLite database, and seed 125+ demo records:
```bash
npx prisma generate
npx prisma db push
node prisma/seed.js
```

### Step 5: Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 4. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# 1. Database connection string (SQLite file or PostgreSQL URI)
DATABASE_URL="file:./dev.db"

# 2. NextAuth.js Secret Key for JWT encryption (Minimum 32 characters)
NEXTAUTH_SECRET="loop-secret-key-32-chars-minimum-super-secure!"

# 3. NextAuth.js Base URL
NEXTAUTH_URL="http://localhost:3000"

# 4. Optional: Anthropic Claude API Key (If omitted, local intelligent fallback engine is used)
ANTHROPIC_API_KEY=""
```

---

## 🗄️ 5. Database & Seed Commands

### Key Database Commands:
| Task | Command | Description |
| :--- | :--- | :--- |
| **Generate Prisma Client** | `npx prisma generate` | Re-generates TypeScript types from `prisma/schema.prisma` |
| **Push Schema to Database** | `npx prisma db push` | Syncs Prisma schema with SQLite/PostgreSQL without migrations |
| **Seed Demo Data** | `node prisma/seed.js` | Clears and populates DB with workspace, 4 demo users, themes, and 125+ feedback items |
| **Open Prisma Studio GUI** | `npx prisma studio` | Launches browser GUI at `http://localhost:5555` to view/edit DB tables |

### 👤 Demo User Credentials for Testing (RBAC):
You can test all 3 RBAC roles on the **Acme Cloud Platform** workspace at [http://localhost:3000/login](http://localhost:3000/login):

| Role | Name | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- | :--- |
| **👑 ADMIN** | **Mayank Dabhi** | `admin@acme.com` | `password123` | Full access: Settings, team management, ingestion, AI, reports |
| **📊 ANALYST** | **Happy Dabhi** | `analyst@acme.com` | `password123` | Feedback ingestion, CSV import, triage inbox, AI classification, reports |
| **👁️ VIEWER** | **Jeet Ubhadiya** | `viewer@acme.com` | `password123` | Read-only access: View dashboard, inbox, trends, Ask LOOP, reports |

---

## 🏗️ 6. Architecture Summary

### Multi-Tenant & RBAC Isolation Model
Every database table (`User`, `Feedback`, `Theme`, `Embedding`, `Report`) is strictly bound to a `workspaceId`. All API queries enforce tenant boundaries via server-side NextAuth session checks.

```
                  +-------------------------------------------------+
                  |              Client Web Browser                 |
                  +-------------------------------------------------+
                                           |
                                           v
                  +-------------------------------------------------+
                  |      Next.js App Router (Client / Server)       |
                  |     - Middleware Auth Guard (/api/auth/session) |
                  |     - RBAC Guard: ADMIN | ANALYST | VIEWER     |
                  +-------------------------------------------------+
                                           |
           +-------------------------------+-------------------------------+
           |                               |                               |
           v                               v                               v
+---------------------+         +---------------------+         +---------------------+
| Feedback Ingestion  |         | AI Engine Pipeline  |         |  Report & Analytics |
| - Manual Entry Form |         | - AI1: Classifier   |         | - Recharts Engine   |
| - CSV Bulk Upload   |         | - AI2: Spike Trends |         | - VoC Executive Report|
| - Sync Integrations |         | - AI3: Ask RAG Vector |       | - PDF Renderer      |
+---------------------+         +---------------------+         +---------------------+
           |                               |                               |
           +-------------------------------+-------------------------------+
                                           |
                                           v
                  +-------------------------------------------------+
                  |               Prisma ORM Layer                  |
                  |      (Workspace Foreign-Key Scoped)             |
                  +-------------------------------------------------+
                                           |
                                           v
                  +-------------------------------------------------+
                  |           Database (SQLite / Postgres)          |
                  |  [Workspace] 1--* [User]                        |
                  |  [Workspace] 1--* [Feedback] 1--* [Embedding]   |
                  |  [Workspace] 1--* [Theme] 1--* [FeedbackTheme]  |
                  |  [Workspace] 1--* [Report]                      |
                  +-------------------------------------------------+
```

---

## 🖼️ 7. Screenshots & App Walkthrough

| Screen | Preview & Description |
| :--- | :--- |
| **Landing Page** | Overview of Project LOOP hero section, features grid, and quick access buttons. |
| **Analytics Dashboard** | Live KPI metric cards, volume trends timeline, sentiment donut chart, and top themes breakdown. |
| **Feedback Inbox** | Paginated table with multi-filters (channel, sentiment, status), search bar, and inline status triage. |
| **Spikes & Trends** | AI-driven theme clustering, 7-day volume spike indicators, and theme detail drilldowns. |
| **Ask LOOP Q&A** | Grounded semantic RAG Q&A interface with verbatim source citations (`[Source ID: ...]`). |
| **VoC Reports & PDF** | Executive Voice-of-Customer report generator with 1-click PDF download capabilities. |
| **Team Settings** | Teammate management, role assignment (**ADMIN**, **ANALYST**, **VIEWER**), and workspace preferences. |

---

*Project LOOP — Built for high-performance AI Customer Feedback Intelligence.*
