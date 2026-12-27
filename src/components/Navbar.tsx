'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Terminal,
  BookOpen,
  CheckSquare,
  Flame,
  Code2,
  FileText,
  Award,
  Menu,
  X,
} from 'lucide-react';
import { loadProgress, SecQaProgress } from '@/lib/progress';
import { SECURITY_MODULES } from '@/data/curriculum';

const NAV_LINKS = [
  { href: '/', label: 'Learn', icon: BookOpen },
  { href: '/burp-suite', label: 'Burp Suite', icon: Flame },
  { href: '/playground', label: 'Playground', icon: Terminal },
  { href: '/cheatsheets', label: 'Payloads', icon: Code2 },
  { href: '/report-builder', label: 'CVSS Report', icon: FileText },
  { href: '/ceh-quiz', label: 'CEH Quiz', icon: Award },
  { href: '/checklist', label: 'Checklist', icon: CheckSquare },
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
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/10 group-hover:border-emerald-400 transition-colors">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white">
              SecQA <span className="text-emerald-400">Lab</span>
            </span>
            <span className="hidden xl:block text-[10px] uppercase tracking-widest text-slate-400">
              AppSec • CEH • Bug Bounty
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs shrink-0">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-medium">
              {progress.completedModules.length}/{SECURITY_MODULES.length}
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-300 font-medium">
              {progress.solvedLabs.length}/9 Labs
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#080c17] px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  active
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
