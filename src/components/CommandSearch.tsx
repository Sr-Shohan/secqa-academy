'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, X } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { BURP_SECTIONS } from '@/data/burpPath';

interface SearchEntry {
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

const STATIC_ENTRIES: SearchEntry[] = [
  { title: 'SQL Injection Lab', subtitle: 'Interactive query visualizer & auth bypass', category: 'Playground', href: '/playground?lab=sqli' },
  { title: 'XSS Sandbox Lab', subtitle: 'Safe in-browser XSS & HTML escaping', category: 'Playground', href: '/playground?lab=xss' },
  { title: 'IDOR & Access Control Lab', subtitle: 'API invoice ID tampering', category: 'Playground', href: '/playground?lab=idor' },
  { title: 'JWT Tamper Lab', subtitle: 'Decode claims & test alg:none', category: 'Playground', href: '/playground?lab=jwt' },
  { title: 'Security Headers & CORS Lab', subtitle: 'Harden response headers to 100/100', category: 'Playground', href: '/playground?lab=headers' },
  { title: 'Business Logic Tamper Lab', subtitle: 'Tamper checkout price & quantity', category: 'Playground', href: '/playground?lab=logic' },
  { title: 'SSRF & Path Traversal Lab', subtitle: 'Test cloud metadata & /etc/passwd', category: 'Playground', href: '/playground?lab=ssrf' },
  { title: 'OTP Brute-Force / Rate-Limit Lab', subtitle: 'Intruder burst vs 429 lockout', category: 'Playground', href: '/playground?lab=otp' },
  { title: 'CSRF Simulator Lab', subtitle: 'Cross-site form attack vs SameSite', category: 'Playground', href: '/playground?lab=csrf' },
  { title: 'CVSS v3.1 Report Builder', subtitle: 'Calculate CVSS & generate Bug Bounty / Jira Markdown', category: 'Tool', href: '/report-builder' },
  { title: 'Payloads & Playwright Vault', subtitle: 'Copyable SQLi, XSS, Nmap, and Playwright security specs', category: 'Tool', href: '/cheatsheets' },
  { title: 'Pre-Release QA Security Checklist', subtitle: '20-point sign-off checklist with Markdown export', category: 'Tool', href: '/checklist' },
];

export function CommandSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const mods: SearchEntry[] = SECURITY_MODULES.map((m) => ({
      title: `${String(m.id).padStart(2, '0')} ${m.title}`,
      subtitle: m.subtitle,
      category: m.category,
      href: `/learn/${m.slug}`,
    }));
    const burp: SearchEntry[] = BURP_SECTIONS.map((b) => ({
      title: `Burp: ${b.title}`,
      subtitle: b.subtitle,
      category: 'Burp Suite',
      href: `/burp-suite#${b.slug}`,
    }));
    return [...mods, ...STATIC_ENTRIES, ...burp];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 8);
    return allEntries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [allEntries, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectEntry = (href: string) => {
    setOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs text-neutral-500 hover:border-neutral-950 hover:text-neutral-950 transition-colors cursor-pointer"
        aria-label="Open quick search"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden sm:inline font-mono text-[10px] text-neutral-400">Ctrl K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-neutral-950/40 backdrop-blur-[2px] pt-20 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-neutral-300 bg-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
              <Search className="h-4 w-4 text-neutral-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIdx((prev) => Math.min(prev + 1, results.length - 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIdx((prev) => Math.max(prev - 1, 0));
                  } else if (e.key === 'Enter' && results[activeIdx]) {
                    selectEntry(results[activeIdx].href);
                  }
                }}
                placeholder="Jump to module, lab, Burp guide, or tool..."
                className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-neutral-400 hover:text-neutral-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100">
              {results.length === 0 ? (
                <div className="p-6 text-center text-xs text-neutral-500">
                  No matching topics found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item, idx) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => selectEntry(item.href)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                      idx === activeIdx ? 'bg-neutral-100' : 'bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase text-orange-600 shrink-0">
                          {item.category}
                        </span>
                        <span className="text-sm font-medium text-neutral-950 truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-200 bg-[#f8f8f6] px-4 py-2 font-mono text-[10px] text-neutral-400">
              <span>↑↓ navigate &middot; ↵ open &middot; esc close</span>
              <span>{results.length} results</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
