'use client';

import React from 'react';
import { AppSidebar } from '@/components/layout';
import { FilePlus, LayoutDashboard, FileText } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const navItems = [
    { icon: <FilePlus size={16} />, label: 'Intake', href: '/dashboard/intake' },
    { icon: <LayoutDashboard size={16} />, label: 'Dashboard', href: '/dashboard/dashboard' },
    { icon: <FileText size={16} />, label: 'Proof Packs', href: '/dashboard/reports' },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="Client Proof Pack Builder" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}