'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WorkspaceIndexPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/workspace/booking-seed-1');
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
      <div className="text-center text-xs font-semibold text-slate-500">
        Loading Follow-Up Workspace...
      </div>
    </div>
  );
}
