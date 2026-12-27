import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { SECURITY_MODULES } from '@/data/curriculum';
import { ModuleViewer } from '@/components/ModuleViewer';

export function generateStaticParams() {
  return SECURITY_MODULES.map((m) => ({ slug: m.slug }));
}

async function ModuleContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const moduleData = SECURITY_MODULES.find((m) => m.slug === slug);

  if (!moduleData) {
    notFound();
  }

  return <ModuleViewer moduleData={moduleData} />;
}

export default function LearnModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-400">
          Loading module...
        </div>
      }
    >
      <ModuleContent params={params} />
    </Suspense>
  );
}
