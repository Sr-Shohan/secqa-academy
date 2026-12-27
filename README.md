# SecQA — Application Security Testing Manual & Lab

[![Live Demo](https://img.shields.io/badge/Live%20Site-secqa--academy.vercel.app-ea580c?style=for-the-badge&logo=vercel&logoColor=white)](https://secqa-academy.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-111111?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111111?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-111111?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Live Site:** **https://secqa-academy.vercel.app/**

**SecQA** is a minimalist, Swiss-editorial **Application Security Testing**, **CEH**, and **Bug Bounty** field manual built for **QA Engineers**. Every concept is broken down with plain-English analogies, custom animated SVG attack/defense flow diagrams, clickable Burp Suite mini-simulators, and nine safe in-browser labs.

---

## Highlights

- **Animated Attack & Defense Flow Diagrams**
  - Custom 60fps SVG diagrams inside every learning module, every playground lab, and the Burp Suite guide.
  - Toggle live between **Vulnerable** and **Secure** paths to watch packets breach the target node or bounce off the trust-boundary guard (`401`, `403`, `429`, parameterized, escaped), plus **Play / Pause** and reduced-motion support.
- **Interactive Curriculum Index (`/`)**
  - Multi-facet filtering by **Category**, **Difficulty Level**, **Has Lab**, **Unread Only**, and live text search.
  - **One-click completion toggles** and expandable **Preview** drawers showing each module's analogy, QA rule of thumb, and direct lab links.
  - Live progress bars in the telemetry strip and a dynamic **`Continue Module XX`** resume CTA.
- **16-Module Reading Experience (`/learn/[slug]`)**
  - **Plain-English Analogy** + interactive **Auto-Play 3-Step Concept Flow** (`Normal Flow` → `What Changes` → `Server Reaction`).
  - Step-by-step QA testing instructions, **QA Test Cases (Input / Expected / Red Flag)**, copyable payloads, vulnerable vs. secure code comparisons, and a quick knowledge check.
  - Top **2px reading progress bar**, in-page quick-jump anchors, live sidebar checkmarks, and a mobile module switcher.
- **Interactive Burp Suite Field Guide (`/burp-suite`)**
  - Animated `Browser ↔ Burp Proxy (127.0.0.1:8080) ↔ Target API` MITM architecture diagram.
  - **7 clickable mini-simulators** with real HTTP request/response transcripts:
    1. **Proxy Listener & CA Setup** — Toggle listener & launch built-in browser.
    2. **Intercept** — Tamper `"role": "user"` → `"admin"`, then click **Forward** or **Drop**.
    3. **Target Scope** — Live-filter the Site Map by scope, static assets, and parameters.
    4. **Repeater** — Switch between `ID: 1042` and `ID: 1041` and fire to trigger IDOR.
    5. **Intruder** — Run requests and sort by Length to spot the `200 OK` anomaly.
    6. **Decoder** — Live Base64 encode/decode workbench.
    7. **5-Minute QA Workflow** — Interactive step-by-step sprint playbook.
- **Security Testing Playground (`/playground`)**
  - **9 safe, client-side labs** with **Vulnerable vs. Secure** mode toggles, guided **3-step mission checklists** (`Mission X/3`), live progress bars, collapsible hints, and prev/next lab navigation:
    1. SQL Injection
    2. XSS Sandbox
    3. IDOR / Access Control
    4. JWT Tampering (`role: admin`, `alg: none`)
    5. Security Headers & CORS Hardening (0–100 scorer)
    6. Business Logic & Checkout Tamper
    7. SSRF & Path Traversal (`169.254.169.254`, `../../../../etc/passwd`)
    8. OTP Brute-Force & Rate Limit (`429 Too Many Requests`)
    9. CSRF Simulator (`SameSite=Strict` + Anti-CSRF token)
- **Payloads, Commands & Playwright Vault (`/cheatsheets`)**
  - Searchable one-click-copy SQLi/XSS/SSRF/SSTI probes, CEH Nmap & recon commands, and **Playwright automated security assertions**.
- **CVSS v3.1 Bug Report Builder (`/report-builder`)**
  - Live CVSS v3.1 base score & vector calculator with vulnerability presets and instant Markdown generation for **Bug Bounty** and **Jira Security Tickets**.
- **20-Point QA Security Checklist (`/checklist`)**
  - Filterable by **Category** and **Severity** (`Critical`, `High`, `Medium`), progress bar, bulk **Check all visible**, and one-click **`Copy Sign-Off MD`** export for PRs/release tickets.
- **Global Command Search (`Ctrl+K` / `⌘K`)**
  - Keyboard-navigable quick-jump palette (`↑` / `↓` / `Enter` / `Esc`) across all 16 modules, 9 labs, 7 Burp sections, and tools.
- **Local Progress Persistence**
  - Tracks completed modules, solved playground labs, and verified checklist items in `localStorage`.

---

## Routes

| Route | Description |
|---|---|
| `/` | Interactive Curriculum Index, progress strip, filters & inline previews |
| `/learn/[slug]` | 16 editorial modules with animated diagrams, analogies & quizzes |
| `/burp-suite` | Interactive Burp Suite field guide with 7 clickable mini-simulators |
| `/playground` | 9 hands-on labs with animated diagrams, guided missions & hints |
| `/cheatsheets` | Searchable payloads, CEH/Nmap commands & Playwright security specs |
| `/report-builder` | CVSS v3.1 calculator & Bug Bounty / Jira Markdown generator |
| `/checklist` | 20-point pre-release checklist with severity filters & MD sign-off export |

---

## Curriculum Overview (16 Modules)

| # | Module | Category | Focus |
|---|---|---|---|
| 01 | Security Testing Mindset & Recon for QA | Foundations | Attack surface mapping, DevTools, client vs. server validation |
| 02 | Authentication, Sessions & JWT Testing | Auth & Access | Account enumeration, cookie flags, rate limits, JWTs |
| 03 | Broken Access Control & IDOR | Auth & Access | Horizontal/vertical IDOR, missing function-level checks |
| 04 | Injection Flaws (SQLi, NoSQLi & Command) | Injection & XSS | SQL/NoSQL probes, parameterized queries |
| 05 | Cross-Site Scripting (XSS) | Injection & XSS | Reflected, Stored & DOM XSS, DOMPurify, CSP |
| 06 | CSRF, CORS & Clickjacking | Auth & Access | SameSite cookies, Origin reflection, `frame-ancestors` |
| 07 | API Security & Business Logic Abuse | API & Logic | Mass Assignment, Excessive Data Exposure, price tampering |
| 08 | File Uploads, Path Traversal & SSRF | API & Logic | SVG XSS, `../../etc/passwd`, cloud metadata SSRF |
| 09 | Security Headers & Misconfigurations | Config & Ops | HSTS, `nosniff`, CSP, stack-trace leakage |
| 10 | QA Security Workflow & Tooling | Config & Ops | Sprint smoke tests, `npm audit`, OWASP ZAP |
| 11 | CEH Footprinting, OSINT & Subdomain Recon | CEH & Bug Bounty | `crt.sh`, `subfinder`, Google Dorks, Subdomain Takeover |
| 12 | Scanning, Enumeration & Burp Workflow | CEH & Bug Bounty | Nmap (`-sS`, `-sV`), `ffuf`, Burp Repeater |
| 13 | GraphQL, WebSockets & OAuth 2.0 Testing | API & Logic | Introspection, `redirect_uri` theft, missing `state` |
| 14 | XXE, SSTI & Deserialization (P1 Bounty Bugs) | Injection & XSS | `{{7*7}}` SSTI probes, XML external entities |
| 15 | Race Conditions, Rate-Limit & 2FA Bypasses | Auth & Access | Parallel coupon double-spend, 2FA response tampering |
| 16 | Bug Bounty Reporting, CVSS & CEH Ethics | CEH & Bug Bounty | Scope, non-destructive PoCs, CVSS & report templates |

---

## Design System

- **Editorial Paper + Matte Ink:** Warm stone background (`#f8f8f6`), obsidian ink (`#111111`), hairline rules (`#e5e5e5`), single signal-orange accent (`#ea580c`), and matte-ink (`#111318` / `#141416`) code blocks, terminals, diagrams, and Burp Suite simulators.
- **Typography:** Tight geometric headings paired with a `66ch` reading measure (`line-height: 1.72`) and `tabular-nums` alignment for indices and progress counters.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Visuals:** Native SVG `<animateMotion>` flow diagrams
- **Deployment:** Vercel

---

## Run Locally

```bash
git clone https://github.com/Sr-Shohan/secqa-academy.git
cd secqa-academy
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Press **`Ctrl+K`** anywhere to open quick search.
