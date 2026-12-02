<div align="center">

# ✍️ Fast-E-Contract

**Create, send and legally sign B2B contracts in under two minutes — straight from Telegram.**

A full-stack, TypeScript + Node.js monorepo: a Telegram bot, a REST API, a Telegram Mini-App and a web dashboard that share one Supabase backend.

![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3FCF8E?logo=supabase&logoColor=white)
![Turborepo](https://img.shields.io/badge/Turborepo-monorepo-EF4444?logo=turborepo&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Jest%20%2B%20Supertest-C21325?logo=jest&logoColor=white)

[Features](#-features) · [Architecture](#-architecture) · [Quick start](#-quick-start) · [API](#-api-reference) · [Design decisions](#-design-decisions-the-why) · [Roadmap](#-roadmap)

</div>

---

## 📖 Table of contents

1. [What is Fast-E-Contract?](#-what-is-fast-e-contract)
2. [Features](#-features)
3. [Architecture](#-architecture)
4. [Tech stack](#-tech-stack)
5. [Repository layout](#-repository-layout)
6. [Quick start](#-quick-start)
7. [Configuration](#-configuration)
8. [API reference](#-api-reference)
9. [Core flows](#-core-flows)
10. [Data model](#-data-model)
11. [Design decisions (the "why")](#-design-decisions-the-why)
12. [Glossary](#-glossary)
13. [Testing](#-testing)
14. [Deployment](#-deployment)
15. [Project stats](#-project-stats)
16. [Roadmap](#-roadmap)
17. [Contributing](#-contributing)
18. [License](#-license)

---

## 💡 What is Fast-E-Contract?

Freelancers and small agencies lose hours to a boring loop: write a contract in Word, export a PDF, email it, wait, chase a signature, file it somewhere. **Fast-E-Contract collapses that loop into a chat conversation.**

1. A freelancer talks to a **Telegram bot** (or a Telegram **Mini-App** form) and fills in the parties, scope and amounts.
2. The system renders a professional **PDF contract** (European B2B template, fully customisable).
3. The counter-party receives an **emailed secure link**, verifies their e-mail address and signs on a canvas.
4. Both signatures are embedded, the signed PDF is **emailed to both sides**, optionally **backed up to Google Drive / Sheets**, and an **invoice** can be generated with one tap.

Everything is also reachable from a **web dashboard**, so power-users can manage contracts, billing and settings from a browser.

> **Who is this repo for?** Developers who want a real-world reference for a multi-surface product (chat bot + REST API + mini-app + dashboard) built as a clean monorepo.

---

## ✨ Features

| Area | Capability |
|---|---|
| 🤖 **Telegram bot** | Wizard-style flows (Telegraf scenes), persistent keyboard, `/new_contract`, `/settings`, `/custom_template`, `/dashboard`, `/help`, "My Contracts" history with on-demand PDF download |
| 📝 **Contract generation** | Puppeteer renders HTML → PDF; default 8-article European B2B agreement; dynamic `[Placeholders]` (names, VAT, amounts, dates…) |
| 🧩 **Template editor** | Block-based **Tiptap** editor with drag-and-drop (`@hello-pangea/dnd`) and draggable *variable chips*, served as a Telegram Mini-App |
| ✍️ **E-signatures** | Canvas signature, stored once per profile and reused; dual-party signing with timestamp + security log |
| 🛡️ **Anti-fraud guards** | E-mail-verified signer identity, **self-sign prevention**, signer must match the expected counter-party |
| 🧾 **Invoicing** | Zebra-table invoice PDF with configurable VAT %, fixed tax and income-tax withholding |
| 📬 **Delivery** | Nodemailer service (IPv4-forced SMTP), signed-PDF e-mail to both parties |
| ☁️ **Integrations** | Google Apps Script webhook → Google Sheets rows + Drive PDF backup (no OAuth needed for users) |
| 🔐 **Auth** | Telegram Mini-App `initData` HMAC verification → real Supabase (GoTrue) sessions; short-lived **magic-link** login from bot to browser |
| 📊 **Web dashboard** | Stats, contract list/filter, 5-step creation wizard, contract timeline + audit log, signing page, billing, notifications, profile/KYC, settings, help-centre |
| 📚 **API docs** | Auto-generated **Swagger / OpenAPI** UI at `/api-docs` |
| 🧪 **Tests** | Jest + Supertest with mocked Supabase/Telegraf/Puppeteer |

---

## 🏗 Architecture

### System context

```mermaid
flowchart LR
    subgraph Clients
        U1([👤 Freelancer<br/>Telegram])
        U2([👤 Freelancer<br/>Browser])
        U3([🤝 Counter-party<br/>Email link])
    end

    subgraph Monorepo["Fast-E-Contract monorepo (Turborepo)"]
        BOT[🤖 Telegram Bot<br/>Telegraf scenes]
        WEB[📱 Mini-App<br/>Next.js :3001]
        DASH[📊 Dashboard<br/>Next.js :3005]
        API[⚙️ REST API<br/>Express 5 :3000]
        TYPES[(📦 @fast-e-contract/types)]
    end

    subgraph External
        SB[(🗄 Supabase<br/>Postgres + Auth)]
        SMTP[✉️ SMTP / Gmail]
        GAS[📑 Google Apps Script<br/>Sheets + Drive]
        TG[Telegram Bot API]
    end

    U1 <--> TG <--> BOT
    U1 --> WEB
    U2 --> DASH
    U3 --> WEB
    WEB --> API
    DASH --> API
    BOT -.in-process.- API
    API --> SB
    BOT --> SB
    API --> SMTP
    API --> GAS
    TYPES -.shared types.-> WEB
    TYPES -.shared types.-> DASH
```

### Request layering (backend)

```mermaid
flowchart TB
    R[HTTP request] --> M1[CORS + JSON parser]
    M1 --> M2{Protected route?}
    M2 -- yes --> A[verifyJWT<br/>Supabase Auth]
    A --> O[requireContractOwner]
    M2 -- no --> H
    O --> H[Route handler<br/>server.js]
    H --> S1[pdf.services<br/>Puppeteer]
    H --> S2[email.services<br/>Nodemailer]
    H --> S3[invoice.services]
    H --> S4[appsScript.services]
    H --> DB[(Supabase<br/>users · contracts · invoices)]
```

---

## 🧰 Tech stack

| Layer | Technology | Notes |
|---|---|---|
| Monorepo | **npm workspaces + Turborepo** | cached `build`, `lint`, `test` pipelines |
| Backend | **Node.js 22, Express 5** | REST API + embedded Telegram bot |
| Bot | **Telegraf 4** (WizardScene, sessions) | conversational UX |
| Database & Auth | **Supabase** (Postgres, GoTrue) | `users`, `contracts`, `invoices` |
| PDF | **Puppeteer** + system Chromium | HTML → PDF for contracts & invoices |
| E-mail | **Nodemailer** | SMTP over TLS, IPv4 forced |
| Mini-App | **Next.js 16, React 19, Tailwind 4** | Tiptap, react-select, react-signature-canvas |
| Dashboard | **Next.js 16, React 19, Tailwind 4, shadcn/ui + Base UI** | `next-themes` dark mode, Hugeicons/Lucide |
| Shared | **TypeScript** package | domain types used by both frontends |
| Docs | **swagger-autogen + swagger-ui-express** | OpenAPI at `/api-docs` |
| Quality | **Jest, Supertest, ESLint 9** | |
| Delivery | **Docker** (backend), **Vercel** (frontends) | |

---

## 🗂 Repository layout

```text
fast-e-contract/
├── apps/
│   ├── backend/                 # Express API + Telegram bot
│   │   ├── server.js            #   routes, auth endpoints, signing logic
│   │   ├── bots/telegram.bot.js #   Telegraf wizards & commands
│   │   ├── services/            #   pdf · email · invoice · appsScript · ai · dns · frontendUrl
│   │   ├── middleware/          #   verifyJWT, requireContractOwner
│   │   ├── tests/               #   Jest (api/ + services/)
│   │   └── swagger.js           #   OpenAPI generator
│   ├── e-contract-web/          # Telegram Mini-App (forms, editor, signature)
│   │   └── app/{page,contract,editor,profile}
│   └── dashboard/               # Full web dashboard (Next.js App Router)
│       ├── app/                 #   billing · contracts · help · notifications · profile · settings · sign
│       └── components/          #   dashboard/* feature folders + ui/* primitives
├── packages/
│   └── types/                   # @fast-e-contract/types (User, Contract, ApiResponse)
├── Dockerfile                   # Backend image (Node 22 + Chromium)
├── start-all.js                 # Local dev orchestrator (frontend + tunnel + backend)
├── turbo.json
└── package.json                 # npm workspaces
```

---

## 🚀 Quick start

### Prerequisites

- **Node.js ≥ 22** and **npm ≥ 10**
- A **Supabase** project (free tier is enough)
- A Telegram bot token from [@BotFather](https://t.me/BotFather)
- Chromium available to Puppeteer (installed automatically, or set `PUPPETEER_EXECUTABLE_PATH`)

### 1. Install

```bash
git clone https://github.com/ashkanjaycob/Freelancers-contract-invoice-creator.git
cd Freelancers-contract-invoice-creator
npm install
```

### 2. Configure

```bash
cp apps/backend/.env.example apps/backend/.env       # fill in the values below
echo 'NEXT_PUBLIC_BACKEND_URL=http://localhost:3000' > apps/e-contract-web/.env.local
echo 'NEXT_PUBLIC_API_URL=http://localhost:3000'     > apps/dashboard/.env.local
```

### 3. Run

```bash
npm run dev            # turbo: backend + both frontends
```

| Service | URL |
|---|---|
| API | http://localhost:3000 |
| Swagger UI | http://localhost:3000/api-docs |
| Mini-App | http://localhost:3001 |
| Dashboard | http://localhost:3005 |

> Telegram Mini-Apps require **HTTPS**. For local development expose port 3001 through any tunnel (e.g. `cloudflared tunnel --url http://localhost:3001`) and set `FRONTEND_URL` to the tunnel URL.

---

## ⚙️ Configuration

All backend settings are environment variables (`apps/backend/.env`).

| Variable | Required | Purpose |
|---|:---:|---|
| `SUPABASE_URL` | ✅ | Supabase project URL |
| `SUPABASE_KEY` | ✅ | Supabase API key used by the server |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Admin operations (creating Auth users/sessions) |
| `SUPABASE_JWT_SECRET` | ✅ | Signs/verifies magic-link tokens |
| `TELEGRAM_BOT_TOKEN` | ✅ | Bot token; also the key for Mini-App `initData` HMAC |
| `FRONTEND_URL` | ✅ | Public HTTPS URL of the Mini-App |
| `FALLBACK_FRONTEND_URL` | ➖ | Used automatically when the main URL fails its health check |
| `DASHBOARD_URL` | ➖ | Public URL of the dashboard (magic-link target) |
| `EMAIL_USER` / `EMAIL_PASS` | ➖ | SMTP credentials (use an app password). Without them, e-mails are skipped |
| `SELLER_CHAT_ID` | ➖ | Telegram chat that receives operational notices |
| `BOT_PROXY` / `HTTPS_PROXY` / `HTTP_PROXY` | ➖ | Proxy for regions where Telegram is filtered |
| `GOOGLE_GEMINI_API_KEY` | ➖ | Only for the optional AI extraction service |
| `TUTORIAL_GIF_URL` | ➖ | Onboarding animation |
| `PUPPETEER_EXECUTABLE_PATH` | ➖ | Custom Chromium path (set in Docker) |
| `ADMIN_LOGS_SECRET` | ➖ | Enables `GET /api/admin/logs?secret=…` (live log tail). Endpoint is disabled when unset |
| `PORT` | ➖ | API port (default `3000`) |

> 🔒 **Never commit `.env` files.** They are git-ignored.

---

## 📡 API reference

Interactive docs: **`/api-docs`** (Swagger UI). Summary:

### Public / Mini-App

| Method | Route | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `GET` | `/api/contract/:id/status` | Contract status + signer info |
| `GET` | `/api/profile/:id` | Profile by Telegram id |
| `GET` / `POST` | `/api/get-template` · `/api/save-template` | Read / save custom template |
| `POST` | `/api/save-profile-signature` | Store reusable signature |
| `POST` | `/api/save-profile-webapp` | Save profile (incl. tax settings) |
| `POST` | `/api/create-contract-webapp` | Create contract + PDF + notifications |
| `POST` | `/api/sign-contract` | Counter-party signs (e-mail verified) |
| `GET` | `/api/public/contract/:id` | Public contract view for the signer |
| `POST` | `/api/public/verify-email/:id` | Verify signer e-mail |
| `POST` | `/api/public/sign-contract/:id` | RESTful alias of signing |

### Authentication

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/auth/telegram-mini-app` | Validate `initData` HMAC → Supabase session |
| `POST` | `/api/auth/magic-login` | Exchange short-lived magic-link JWT → session |

### Dashboard (`Authorization: Bearer <supabase-jwt>`)

| Method | Route | Guard |
|---|---|---|
| `POST` | `/api/dashboard/save-profile` | `verifyJWT` |
| `POST` | `/api/dashboard/save-signature` | `verifyJWT` |
| `POST` | `/api/dashboard/create-contract` | `verifyJWT` |
| `GET` | `/api/dashboard/get-pdf/:id` | `verifyJWT` + `requireContractOwner` |
| `POST` | `/api/dashboard/generate-invoice/:id` | `verifyJWT` + `requireContractOwner` |
| `GET` | `/api/dashboard/get-invoice-pdf/:id` | `verifyJWT` |

---

## 🔄 Core flows

### Creating and signing a contract

```mermaid
sequenceDiagram
    autonumber
    actor F as Freelancer
    participant B as Telegram Bot
    participant W as Mini-App
    participant A as Express API
    participant D as Supabase
    participant M as SMTP
    actor C as Counter-party

    F->>B: /new_contract
    B->>F: Open form (Web App button)
    F->>W: Fill parties, scope, amounts
    W->>A: POST /api/create-contract-webapp
    A->>D: insert contract (status = Pending)
    A->>A: Render PDF (Puppeteer)
    A->>M: Send secure signing link
    M->>C: "Action required: review & sign"
    C->>W: Open link, verify e-mail
    W->>A: POST /api/public/verify-email/:id
    C->>W: Draw signature
    W->>A: POST /api/sign-contract
    A->>A: Guards (not creator, matches expected party)
    A->>D: update (status = Signed, signatures, security log)
    A->>M: Signed PDF to both parties
    A->>B: Notify freelancer
    B->>F: ✅ Signed! Tap to generate invoice
```

### Authentication: Telegram → browser

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant B as Bot
    participant API as Express API
    participant G as Supabase Auth (GoTrue)
    participant D as Dashboard

    U->>B: "🌐 Web Dashboard"
    B->>B: Sign 5-min magic JWT (telegram_id)
    B->>U: Link /auth/magic?token=…
    U->>D: Open link
    D->>API: POST /api/auth/magic-login
    API->>API: Verify JWT signature + expiry
    API->>G: get-or-create user + session
    G-->>API: access / refresh tokens
    API-->>D: session
    D->>API: Bearer access_token on every request
```

### Contract lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: created
    Pending --> Signed: counter-party signs
    Pending --> Cancelled: creator cancels
    Pending --> Rejected: counter-party rejects
    Signed --> [*]
    Cancelled --> [*]
    Rejected --> [*]
```

---

## 🗃 Data model

```mermaid
erDiagram
    USERS ||--o{ CONTRACTS : creates
    CONTRACTS ||--o| INVOICES : "billed by"

    USERS {
        bigint telegram_id PK
        uuid supabase_uid
        string email
        string full_name
        string role "employer | contractor"
        string vat_id
        string address
        text signature
        text custom_template
        numeric tax_rate
        numeric fixed_tax_amount
        numeric income_tax_rate
    }
    CONTRACTS {
        uuid id PK
        string status "Pending | Signed | ..."
        string employer_name
        string contractor_name
        numeric total_amount
        numeric deposit_amount
        numeric remaining_amount
        string currency
        text service_description
        text applied_template "frozen copy at creation"
        text employer_signature
        text contractor_signature
        bigint payment_ref_number "creator telegram_id"
    }
    INVOICES {
        uuid id PK
        uuid contract_id FK
        date issued_date
    }
```

> The schema lives in Supabase; the diagram reflects the columns the code reads and writes. Shared TypeScript shapes are in [`packages/types`](packages/types/index.ts).

---

## 🧭 Design decisions (the "why")

Each decision lists the problem, the choice and the trade-off — useful both for contributors and for anyone evaluating the architecture.

### 1. Telegram-first, web-second
- **Problem:** freelancers (the target users) already live in chat; asking them to open another app is friction.
- **Decision:** the bot is the primary UI; Mini-Apps (WebViews) handle what chat is bad at (long forms, drawing signatures, rich-text editing). The dashboard is the secondary surface.
- **Trade-off:** tied to Telegram's constraints (HTTPS-only Mini-Apps, WebView quirks, SDK version differences — handled with feature checks before calling `showAlert`).

### 2. Monorepo with Turborepo + npm workspaces
- **Problem:** three apps share domain types and are changed together.
- **Decision:** one repo, `packages/types` shared via workspaces, Turborepo for cached task pipelines.
- **Trade-off:** slightly more tooling; in exchange, atomic cross-app changes and a single CI entry point. (Migrated from a flat layout in PR #42.)

### 3. Supabase instead of a self-hosted DB + auth
- **Problem:** need relational data *and* real user sessions without running infrastructure.
- **Decision:** Postgres + GoTrue. Telegram identity is mapped to real Supabase sessions rather than hand-rolled JWTs (replaced an earlier custom-JWT approach).
- **Trade-off:** vendor coupling; mitigated because access is isolated to the query layer and middleware.

### 4. Telegram `initData` HMAC + magic links for authentication
- **Problem:** Telegram has no passwords; the dashboard must still be secure.
- **Decision:** verify Mini-App `initData` with the documented HMAC-SHA256 scheme (key derived from the bot token). For the external browser, the bot issues a **short-lived signed JWT** link that the API exchanges for a session.
- **Trade-off:** account recovery is tied to Telegram access. Intended — the bot *is* the identity provider.

### 5. E-mail verification as the signer identity check
- **Problem:** a Telegram-based self-sign guard was unreliable (the counter-party usually has no Telegram link to the creator).
- **Decision:** the signer must prove control of the expected e-mail; the API rejects signers whose e-mail equals the creator's (`self_sign_blocked`) or doesn't match the counter-party on the contract.
- **Trade-off:** not a qualified e-signature (see [Legal note](#%EF%B8%8F-legal-note)); it is a pragmatic, auditable "simple electronic signature".

### 6. Template frozen at contract creation
- **Problem:** editing your template later must never silently change signed contracts.
- **Decision:** the active template is copied into `applied_template` when the contract is created.
- **Trade-off:** a little duplicated text per row, in exchange for immutability and legal traceability.

### 7. Block-based Tiptap editor with variable chips
- **Problem:** non-technical users must edit legal text without breaking `[Placeholders]`.
- **Decision:** contracts are an ordered list of blocks (drag to reorder); variables are inline *chips* that cannot be half-deleted. The PDF service strips chip markup and substitutes real values.
- **Trade-off:** custom parsing logic instead of free-form HTML; chosen for correctness.

### 8. Puppeteer (HTML → PDF)
- **Problem:** contracts need pixel-consistent, print-ready layout, with branding and RTL/LTR flexibility.
- **Decision:** author documents in HTML/CSS and print with headless Chromium; Docker image ships system Chromium.
- **Trade-off:** heavier runtime than a PDF library, but far faster to design and iterate.

### 9. Google Apps Script webhook for Sheets/Drive backup
- **Problem:** non-technical users want records in *their* Google account, but OAuth verification for Drive/Sheets scopes is expensive for a side project.
- **Decision:** the bot hands the user a small script; they deploy it as a web app and paste the URL. The API just POSTs JSON (and the PDF as base64).
- **Trade-off:** manual setup step, zero OAuth review and zero data held by us.

### 10. Resilience tweaks for hostile networks
- **Problem:** Telegram is filtered/blocked in some regions and some hosts have broken IPv6.
- **Decision:** `telegramDns.service` probes a pool of official Telegram IPs and pins the first reachable one; proxy support via env vars; SMTP forced to IPv4; the frontend URL has a health-checked fallback.
- **Trade-off:** extra code paths — but they are what made the product usable in its target market.

### 11. Dashboard built UI-first with typed mock data
- **Problem:** design iteration shouldn't wait for every endpoint.
- **Decision:** the dashboard ships complete screens (wizard, signing, billing, help-centre…) on typed mock data (`components/dashboard/mock-data.ts`) behind feature folders; wiring to `/api/dashboard/*` is incremental.
- **Trade-off:** honest status — the UI is ahead of the integration (see [Roadmap](#-roadmap)).

### 12. Mocked external services in tests
- **Decision:** Supabase, Telegraf and Puppeteer are mocked so tests never touch production data or send real messages (see [`apps/backend/TESTING.md`](apps/backend/TESTING.md)).

---

## 📚 Glossary

| Term | Meaning |
|---|---|
| **Employer / Client** | The party paying for the services. |
| **Contractor** | The party delivering the services (typically the freelancer using the bot). |
| **Telegram Mini-App (Web App)** | A web page opened inside Telegram that receives signed user data (`initData`). |
| **`initData`** | Query-string payload Telegram gives a Mini-App; its `hash` proves it came from Telegram. |
| **Magic link** | One-time login URL containing a short-lived signed token. |
| **GoTrue** | Supabase's authentication service (issues the access/refresh tokens). |
| **Wizard scene** | Telegraf's multi-step conversation abstraction. |
| **Variable chip** | Non-editable inline token in the editor (e.g. `[Contractor Name]`) replaced at PDF time. |
| **Applied template** | The snapshot of the template stored on the contract when it was created. |
| **Security log** | Metadata captured at signing time (timestamp, client info) to support auditability. |
| **VAT / Tax ID** | Party tax identifier printed on contracts and invoices. |
| **Turborepo** | Build system that caches and orchestrates tasks across workspaces. |

### ⚖️ Legal note

Fast-E-Contract produces **simple electronic signatures** with e-mail identity verification and an audit trail. Legal validity depends on jurisdiction and contract type; it is **not** a qualified electronic signature (e.g. eIDAS QES). The generated templates are examples, **not legal advice**.

---

## 🧪 Testing

```bash
npm test                                  # all workspaces via Turborepo
npm test --workspace=@fast-e-contract/backend
npx jest apps/backend/tests/services/pdf.test.js
```

- **API tests** (`tests/api`): Supertest against the Express app with Supabase/Telegraf/Puppeteer mocked.
- **Service tests** (`tests/services`): PDF generation logic.
- Conventions are documented in [`apps/backend/TESTING.md`](apps/backend/TESTING.md).

---

## 🚢 Deployment

| Component | Target | Notes |
|---|---|---|
| Backend + bot | Any Docker host (Render, Fly, VPS) | `docker build -t fast-e-contract . && docker run -p 3000:3000 --env-file apps/backend/.env fast-e-contract` |
| Mini-App / Dashboard | Vercel | set `NEXT_PUBLIC_BACKEND_URL` / `NEXT_PUBLIC_API_URL` to the public API URL; call the API **directly** (not through a Vercel rewrite) to avoid serverless timeouts during PDF generation |

The image is based on `node:22-slim` and installs system Chromium + fonts for Puppeteer.

---

## 📈 Project stats

Built in public over **~7 weeks** (June 16 → July 26, 2026).

```mermaid
pie showData title Source lines by workspace
    "Dashboard (Next.js)" : 10497
    "Backend (Node/Express)" : 2572
    "Mini-App (Next.js)" : 2239
    "Shared types" : 38
```

```mermaid
pie showData title Commits by type (Conventional Commits)
    "feat" : 67
    "fix" : 40
    "chore" : 8
    "refactor" : 6
    "style" : 4
    "hotfix" : 3
    "test" : 1
```

---

## 🗺 Roadmap

- [x] Telegram bot with wizard flows and persistent menu
- [x] PDF contracts, custom block templates, dual e-signatures
- [x] E-mail verification and self-sign protection
- [x] Invoices with tax settings
- [x] Google Sheets / Drive backup
- [x] Supabase-backed auth for Mini-App and dashboard (magic link)
- [x] Monorepo migration
- [x] Dashboard UI: contracts, wizard, signing, billing, notifications, profile, settings, help
- [ ] Connect dashboard screens to live `/api/dashboard/*` endpoints (replace mock data)
- [ ] Split `server.js` into routers/controllers and add input validation (e.g. Zod)
- [ ] Contract status `Rejected` / `Cancelled` flows end-to-end
- [ ] Rate limiting, stricter CORS allow-list, structured logging
- [ ] Database migrations checked into the repo
- [ ] CI pipeline (lint + test + build) on GitHub Actions
- [ ] i18n for the dashboard
- [ ] Optional AI clause drafting (Gemini service is scaffolded)

---

## 🤝 Contributing

1. Fork and create a branch: `git checkout -b feat/my-change`
2. Follow **[Conventional Commits](https://www.conventionalcommits.org)** (`feat:`, `fix:`, `docs:` …)
3. Add or update tests, run `npm run lint && npm test`
4. Open a pull request describing *what* and *why*

Please report security issues privately rather than in public issues.

---

## 📄 License

Released under the **MIT License** — see [`LICENSE`](LICENSE).

<div align="center">

Built with ☕ by [Ashkan Yaghoobi](https://github.com/ashkanjaycob)

</div>
