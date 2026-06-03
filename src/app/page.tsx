'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import HomePage from './HomePage';
import AdminPanel from '@/components/AdminPanel';

function PageContent() {
  const searchParams = useSearchParams();
  const isAdmin = searchParams.get('key') === 'royal2026';

  if (isAdmin) {
    return <AdminPanel />;
  }

  return <HomePage />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>}>
      <PageContent />
    </Suspense>
  );
}
