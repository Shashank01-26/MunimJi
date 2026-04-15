import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'MunimJi — AI Money OS',
  description: 'A smart financial assistant that helps you understand, control, and improve your money.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="h-full antialiased" style={{ fontFamily: 'DM Sans, sans-serif' }}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
