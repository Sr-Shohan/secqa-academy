'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CommandSearch } from '@/components/CommandSearch';
import { loadProgress, SecQaProgress } from '@/lib/progress';
import { SECURITY_MODULES } from '@/data/curriculum';

const NAV_LINKS = [
  { href: '/', label: 'Curriculum' },
  { href: '/burp-suite', label: 'Burp Suite' },
  { href: '/playground', label: 'Playground' },
  { href: '/cheatsheets', label: 'Payloads' },
  { href: '/report-builder', label: 'CVSS' },
  { href: '/checklist', label: 'Checklist' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState<SecQaProgress>({
    completedModules: [],
    solvedLabs: [],
    checkedItems: [],
  });

  useEffect(() => {
    setProgress(loadProgress());
    const handler = () => setProgress(loadProgress());
    window.addEventListener('secqa-progress-updated', handler);
    return () => window.removeEventListener('secqa-progress-updated', handler);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname.startsWith('/learn');
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-zinc-950">
          <span className="inline-block h-2 w-2 rounded-full bg-orange-600" />
          <span>SecQA</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] transition-colors ${
                  active
                    ? 'text-zinc-950 font-semibold underline decoration-orange-600 decoration-2 underline-offset-[19px]'
                    : 'text-zinc-600 hover:text-zinc-950 font-medium'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <CommandSearch />
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-neutral-500">
            <span>
              {progress.completedModules.length}/{SECURITY_MODULES.length} mod
            </span>
            <span className="text-neutral-300">/</span>
            <span>{progress.solvedLabs.length}/9 labs</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-neutral-600 hover:text-neutral-950"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-200 font-mono text-[11px] text-zinc-600">
            <span>{progress.completedModules.length}/{SECURITY_MODULES.length} modules done</span>
            <span>{progress.solvedLabs.length}/9 labs solved</span>
          </div>
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2.5 text-sm rounded-md px-2.5 ${
                  active ? 'text-zinc-950 font-semibold bg-zinc-100' : 'text-zinc-700'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
