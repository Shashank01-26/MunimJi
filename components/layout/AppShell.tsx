'use client';

import { Sidebar } from './Sidebar';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-base)' }}>
      <Sidebar />
      <main
        className="flex-1 ml-64 relative z-10"
        style={{ minHeight: '100vh' }}
      >
        {children}
      </main>
    </div>
  );
}
