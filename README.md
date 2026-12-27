# 🛡️ SecQA Lab — Application Security Testing for QA Engineers

[![Live Demo](https://img.shields.io/badge/Live%20Demo-secqa--academy.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://secqa-academy.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**🌐 Live Site:** **https://secqa-academy.vercel.app/**

**SecQA Lab** is a modern, section-by-section **Application Security Testing**, **CEH (Certified Ethical Hacker)**, and **Bug Bounty** learning platform built specifically for **QA Engineers**. Learn every vulnerability in plain English, copy ready-to-use QA test cases & payloads, and practice safely inside an in-browser **Interactive Security Playground**.

---

## ✨ Key Features

- **16-Module Section-by-Section Curriculum**
  - Written specifically for QA Engineers, Bug Bounty beginners, and CEH candidates.
  - Every module includes: **What Is It?**, **Why QA Engineers Care**, **Step-by-Step Testing Instructions**, **QA Test Cases (Input / Expected / Red Flag)**, **Copyable Payloads**, **Vulnerable vs. Secure Code**, and a **Knowledge Check Quiz**.
- **Interactive Security Testing Playground (`/playground`)**
  - 9 safe, client-side simulated labs with a **Vulnerable Mode vs. Secure Mode** toggle:
    1. **SQL Injection Lab** — Live SQL query visualizer & auth bypass practice.
    2. **XSS Sandbox** — Safe in-browser XSS detection & output-encoding comparison.
    3. **IDOR & Access Control Lab** — Simulated REST API inspector for horizontal/vertical IDOR.
    4. **JWT Tampering Lab** — Live JWT claim decoder (`role: admin`, `alg: none`) & signature verification tester.
    5. **Security Headers & CORS Analyzer** — Interactive HTTP response header hardening scorer (0–100).
    6. **Business Logic & Checkout Tamper Lab** — Intercept and tamper with `unitPrice` and `quantity` payloads.
    7. **SSRF & Path Traversal Lab** — Test AWS metadata (`169.254.169.254`), localhost, and `../../../../etc/passwd`.
    8. **OTP Brute-Force & Rate-Limit Lab** — Simulate Burp Intruder bursts vs. `429 Too Many Requests` lockouts.
    9. **CSRF Simulator Lab** — Test cross-site form submission vs. `SameSite=Strict` + Anti-CSRF tokens.
- **Dedicated Burp Suite Learning Path (`/burp-suite`)**
  - 7 step-by-step sections with annotated Burp Suite UI screenshots and real HTTP request/response examples.
- **CVSS v3.1 Bug Report Builder (`/report-builder`)**
  - Live CVSS v3.1 calculator + instant Markdown generator for **HackerOne/Bugcrowd** and **Jira Security Tickets**.
- **Payloads, Commands & Playwright Vault (`/cheatsheets`)**
  - Searchable one-click-copy payloads, Nmap/CEH commands, Google Dorks, and **Playwright automated security assertions**.
- **CEH & AppSec Exam Quiz Arena (`/ceh-quiz`)**
  - Interactive practice exam with live score tracking and explanations.
- **20-Point Pre-Release QA Security Checklist (`/checklist`)**
  - Filterable by category (`Foundations`, `Auth & Access`, `Injection & XSS`, `API & Logic`, `Config & Ops`, `CEH & Bug Bounty`).
- **Automatic Progress Tracking**
  - Tracks completed modules, solved playground labs, and verified checklist items in `localStorage`.

---

## 📚 Curriculum Overview (16 Modules)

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

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## 🚀 Run Locally

```bash
git clone https://github.com/Sr-Shohan/secqa-academy.git
cd secqa-academy
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.
