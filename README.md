# SecQA Lab — Application Security Testing for QA Engineers

A modern, section-by-section learning platform and interactive security testing playground built specifically for QA Engineers.

## Features

- **10-Module Section-by-Section Curriculum**: Covers Security Mindset, Auth & JWT, Broken Access Control (IDOR), SQL/NoSQL Injection, XSS, CSRF/CORS/Clickjacking, API & Business Logic Abuse, File Uploads & SSRF, Security Headers, and QA DevSecOps Workflows.
- **Interactive Security Playground (`/playground`)**:
  - SQL Injection Lab (Vulnerable vs. Parameterized Query Visualizer)
  - XSS Sandbox (Safe in-browser simulation)
  - IDOR & Access Control API Inspector
  - JWT Tampering & `alg: none` Lab
  - Security Headers & CORS Hardening Scorer
  - Business Logic & Checkout Tamper Lab
- **Pre-Release QA Security Checklist (`/checklist`)**: Filterable, persistent checklist saved in `localStorage`.
- **Progress Tracking**: Tracks completed modules, solved labs, and verified checklist items.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel via GitHub

1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: SecQA Lab"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. Click **Deploy** (Next.js is auto-detected with `npm run build`).
