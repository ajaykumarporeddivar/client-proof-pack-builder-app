import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Client Proof Pack Builder — Prove ROI, Justify Retainers',
  description: 'Streamline client proof pack creation, prove ROI, and secure renewals with Client Proof Pack Builder. Built for small digital agencies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <p className="flex items-center gap-2">
            <span role="img" aria-label="lightning bolt">⚡</span> Demo Mode — Client Proof Pack Builder · Built with NEXUS OS
          </p>
          <Link href="/dashboard/dashboard" className="text-white hover:text-zinc-300 transition-colors">
            Open Dashboard →
          </Link>
        </div>
        <div className="pt-9">
          {children}
        </div>
      </body>
    </html>
  );
}