import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-8 mt-16">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>
            <strong className="text-slate-200">SecQA Lab</strong> — Practical Application Security Testing for QA Engineers
          </span>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/burp-suite" className="hover:text-amber-300 transition-colors">
            Burp Suite Path
          </Link>
          <Link href="/playground" className="hover:text-emerald-300 transition-colors">
            Interactive Playground
          </Link>
          <Link href="/checklist" className="hover:text-emerald-300 transition-colors">
            QA Security Checklist
          </Link>
        </div>
      </div>
    </footer>
  );
}
