import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-[#f8f8f6] py-8 mt-20">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-orange-600" />
          <span className="font-medium text-neutral-900">SecQA</span>
          <span>— Application Security Field Manual for QA Engineers</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/burp-suite" className="hover:text-neutral-950 transition-colors">
            Burp Suite
          </Link>
          <Link href="/playground" className="hover:text-neutral-950 transition-colors">
            Playground
          </Link>
          <Link href="/cheatsheets" className="hover:text-neutral-950 transition-colors">
            Payloads
          </Link>
          <Link href="/report-builder" className="hover:text-neutral-950 transition-colors">
            CVSS
          </Link>
          <Link href="/ceh-quiz" className="hover:text-neutral-950 transition-colors">
            CEH Quiz
          </Link>
          <Link href="/checklist" className="hover:text-neutral-950 transition-colors">
            Checklist
          </Link>
        </div>
      </div>
    </footer>
  );
}
