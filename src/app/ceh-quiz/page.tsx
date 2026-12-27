'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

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
    explanation: '-sV probes open ports to determine the exact application and version running.',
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
    explanation: 'When a server-side template engine evaluates {{7*7}} to 49, attacker input is executed as template code.',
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
    explanation: 'JWT payloads are merely Base64URL-encoded. Without jwt.verify(), an attacker can alter any claim.',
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
    explanation: '169.254.169.254 is the link-local cloud metadata service that can expose temporary IAM credentials.',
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
    explanation: 'Testing without explicit authorization or outside the defined Bug Bounty scope violates CEH ethics and law.',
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
    explanation: 'Parallel requests hit the check-then-update window simultaneously, exposing missing DB locks.',
  },
  {
    id: 12,
    domain: 'Footprinting & Recon',
    question: 'A subdomain blog.target.com has a CNAME pointing to an unclaimed S3 bucket or GitHub Pages site. What attack is possible?',
    options: ['ARP Spoofing', 'Subdomain Takeover', 'SQL Injection', 'Buffer Overflow'],
    correct: 1,
    explanation: 'An attacker can claim the dangling third-party resource and host content on the company’s official subdomain.',
  },
];

export default function CehQuizPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = CEH_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;
  const scorePct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            Practice Assessment
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-neutral-950">
            CEH &amp; AppSec Quiz
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Core CEH domains, Nmap, Web/API vulnerabilities, and Bug Bounty ethics.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-semibold text-neutral-950">
            {correctCount}/{CEH_QUESTIONS.length}{' '}
            <span className="text-neutral-400 font-normal">({scorePct}%)</span>
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-950 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>

      <div className="divide-y divide-neutral-200 border-b border-neutral-200">
        {CEH_QUESTIONS.map((q) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          return (
            <div key={q.id} className="py-8 space-y-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-neutral-400">
                  {String(q.id).padStart(2, '0')} / {q.domain}
                </span>
                {isAnswered && (
                  <span className={chosen === q.correct ? 'text-neutral-950 font-semibold' : 'text-orange-600 font-semibold'}>
                    {chosen === q.correct ? 'Correct' : 'Incorrect'}
                  </span>
                )}
              </div>

              <h3 className="text-base font-semibold text-neutral-950">{q.question}</h3>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  let cls = 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900';
                  if (isAnswered) {
                    if (idx === q.correct) cls = 'border-neutral-950 bg-neutral-950 text-white';
                    else if (idx === chosen) cls = 'border-orange-600 bg-orange-50 text-orange-900';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`w-full text-left rounded-md border px-4 py-2.5 text-sm transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <p className="text-xs text-neutral-600 leading-relaxed pl-3 border-l-2 border-neutral-950">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
