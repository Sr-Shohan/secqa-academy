'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CheckSquare, Code2, Flame, Terminal } from 'lucide-react';

const ITEMS = [
  { href: '/', label: 'Learn', icon: BookOpen },
  { href: '/burp-suite', label: 'Burp', icon: Flame },
  { href: '/playground', label: 'Labs', icon: Terminal },
  { href: '/cheatsheets', label: 'Payloads', icon: Code2 },
  { href: '/checklist', label: 'Check', icon: CheckSquare },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname.startsWith('/learn');
    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-neutral-200 bg-[#f8f8f6]/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-5 h-14">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                active ? 'text-neutral-950 font-semibold' : 'text-neutral-500'
              }`}
            >
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-8 rounded-b bg-orange-600" />
              )}
              <Icon className={`h-4 w-4 ${active ? 'text-orange-600' : 'text-neutral-500'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
