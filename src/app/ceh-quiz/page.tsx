'use client';

import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

interface QuizQuestion {
  id: number;
  domain: 'Footprinting & Recon' | 'Scanning & Nmap' | 'Web & API Hacking' | 'Auth & Crypto' | 'Ethics & Bounty';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const CEH_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    domain: 'Footprinting & Recon',
    question: 'Which reconnaissance technique gathers target subdomain info from Certificate Transparency logs without sending packets to the target?',
    options: ['Active Port Scanning', 'Passive Footprinting (e.g. crt.sh)', 'TCP SYN Flooding', 'Banner Grabbing'],
    correct: 1,
    explanation: 'Querying Certificate Transparency logs like crt.sh is 100% passive—it never touches the target infrastructure.',
  },
  {
    id: 2,
    domain: 'Scanning & Nmap',
    question: 'Which Nmap flag performs a half-open TCP SYN (stealth) scan?',
    options: ['-sT', '-sS', '-sU', '-sn'],
    correct: 1,
    explanation: '-sS sends SYN, waits for SYN-ACK, and resets the connection before completing the 3-way handshake.',
  },
  {
    id: 3,
    domain: 'Scanning & Nmap',
    question: 'In Nmap, what does the -sV flag do?',
    options: ['Scans IPv6 addresses only', 'Detects service and version info on open ports', 'Disables DNS resolution', 'Performs a ping sweep'],
    correct: 1,
    explanation: '-sV probes open ports to determine the exact application and version running (e.g., nginx 1.24, OpenSSH 8.9).',
  },
  {
    id: 4,
    domain: 'Web & API Hacking',
    question: 'User B changes GET /api/orders/501 to GET /api/orders/500 and sees User A’s address. What is this vulnerability?',
    options: ['CSRF', 'IDOR (Broken Object Level Authorization)', 'Clickjacking', 'DNS Spoofing'],
    correct: 1,
    explanation: 'IDOR / BOLA is #1 on OWASP API Top 10: accessing another user’s object by changing its ID without authorization checks.',
  },
  {
    id: 5,
    domain: 'Web & API Hacking',
    question: 'Entering {{7*7}} in a PDF invoice title outputs "49". What vulnerability is this?',
    options: ['Reflected XSS', 'Server-Side Template Injection (SSTI)', 'LDAP Injection', 'Open Redirect'],
    correct: 1,
    explanation: 'When a server-side template engine evaluates {{7*7}} to 49, attacker input is executed as template code (often escalatable to RCE).',
  },
  {
    id: 6,
    domain: 'Auth & Crypto',
    question: 'Which HTTP cookie attribute prevents JavaScript (document.cookie) from reading a session cookie?',
    options: ['Secure', 'HttpOnly', 'Path=/', 'Expires'],
    correct: 1,
    explanation: 'HttpOnly blocks client-side JS from accessing the cookie, mitigating session theft via XSS.',
  },
  {
    id: 7,
    domain: 'Auth & Crypto',
    question: 'Why is using jwt.decode() instead of jwt.verify() on the backend a critical vulnerability?',
    options: [
      'decode() is slower than verify()',
      'decode() reads the payload without verifying the cryptographic signature, letting anyone forge role:"admin"',
      'decode() only works on HTTPS',
      'decode() deletes the user’s session',
    ],
    correct: 1,
    explanation: 'JWT payloads are merely Base64URL-encoded. Without jwt.verify(), an attacker can alter any claim and the server blindly trusts it.',
  },
  {
    id: 8,
    domain: 'Web & API Hacking',
    question: 'Which URL is commonly probed during SSRF testing on AWS/GCP/Azure cloud instances?',
    options: [
      'http://8.8.8.8',
      'http://169.254.169.254/latest/meta-data/',
      'https://example.com/robots.txt',
      'http://255.255.255.255',
    ],
    correct: 1,
    explanation: '169.254.169.254 is the link-local cloud metadata service that can expose temporary IAM credentials if SSRF is unmitigated.',
  },
  {
    id: 9,
    domain: 'Web & API Hacking',
    question: 'Which HTTP header defends against Clickjacking by preventing a site from being embedded in an external iframe?',
    options: [
      'X-Content-Type-Options: nosniff',
      'Content-Security-Policy: frame-ancestors \'none\' (or X-Frame-Options: DENY)',
      'Access-Control-Allow-Origin: *',
      'Cache-Control: no-store',
    ],
    correct: 1,
    explanation: 'CSP frame-ancestors and X-Frame-Options instruct browsers to block framing of sensitive pages.',
  },
  {
    id: 10,
    domain: 'Ethics & Bounty',
    question: 'In CEH and Bug Bounty programs, what is the FIRST requirement before running any active security test?',
    options: [
      'Install Kali Linux',
      'Verify written authorization and confirm the target is strictly In-Scope',
      'Run a full Nmap scan on all ports',
      'Report the bug on Twitter/X',
    ],
    correct: 1,
    explanation: 'Testing without explicit authorization or outside the defined Bug Bounty scope is illegal and violates CEH ethics.',
  },
  {
    id: 11,
    domain: 'Web & API Hacking',
    question: 'How do you test for a Race Condition on a single-use promo code?',
    options: [
      'Submit the code once and wait 10 minutes',
      'Send 10+ identical redeem requests simultaneously in parallel (e.g. Burp single-packet attack)',
      'Disable CSS in DevTools',
      'Use HTTP GET instead of POST',
    ],
    correct: 1,
    explanation: 'Parallel requests hit the check-then-update window at the exact same millisecond, exposing missing DB locks.',
  },
  {
    id: 12,
    domain: 'Footprinting & Recon',
    question: 'A subdomain blog.target.com has a CNAME pointing to an unclaimed S3 bucket or GitHub Pages site. What attack is possible?',
    options: ['ARP Spoofing', 'Subdomain Takeover', 'SQL Injection', 'Buffer Overflow'],
    correct: 1,
    explanation: 'An attacker can claim the dangling third-party resource and host phishing or XSS content on the company’s official subdomain.',
  },
];

export default function CehQuizPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = CEH_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;
  const scorePct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0D1528] to-[#080D1A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 mb-3">
            <Award className="h-3.5 w-3.5" />
            <span>CEH &amp; Bug Bounty Practice Exam</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            CEH &amp; AppSec Quiz Arena
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Test your readiness across Footprinting, Nmap Scanning, Web/API Hacking, Auth/Crypto, and Ethics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-center">
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">Score</span>
            <span className="font-mono text-lg font-bold text-emerald-400">
              {correctCount}/{CEH_QUESTIONS.length} ({scorePct}%)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {CEH_QUESTIONS.map((q) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                  Q{String(q.id).padStart(2, '0')} • {q.domain}
                </span>
                {isAnswered &&
                  (chosen === q.correct ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400">
                      <XCircle className="h-4 w-4" /> Incorrect
                    </span>
                  ))}
              </div>

              <h3 className="text-sm sm:text-base font-bold text-white">{q.question}</h3>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  let cls =
                    'border-slate-800 bg-[#070B16] text-slate-300 hover:border-slate-700';
                  if (isAnswered) {
                    if (idx === q.correct) {
                      cls = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                    } else if (idx === chosen) {
                      cls = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left rounded-xl border px-4 py-2.5 text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-emerald-400">Explanation: </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
