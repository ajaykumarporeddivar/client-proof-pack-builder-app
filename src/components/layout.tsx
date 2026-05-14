'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bell,
  Settings,
  User,
  LayoutDashboard,
  FilePlus,
  FileText,
  Package,
  ArrowRight,
  HelpCircle,
  LogOut,
  X,
  Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DEMO_USER } from '@/lib/data';
import { Button, Avatar, Badge } from '@/components/ui'; // Assuming Avatar and Badge are in ui.tsx

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  count?: number;
}

interface AppSidebarProps {
  items: NavItem[];
  projectName: string;
  className?: string;
}

export function AppSidebar({ items, projectName, className }: AppSidebarProps) {
  const user = DEMO_USER; // Use the demo user
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      {/* Mobile Sidebar Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-[99] p-2 rounded-md bg-zinc-900 text-zinc-100 hover:bg-zinc-700"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-zinc-900 text-zinc-100 flex flex-col pt-4 pb-4 border-r border-zinc-800 z-50 transition-transform duration-300 ease-in-out",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        <div className="flex items-center justify-between px-6 mb-8 mt-10 lg:mt-0">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Package size={24} className="text-zinc-400" />
            <span className="text-lg font-semibold tracking-tight">{projectName}</span>
          </Link>
          <button
            className="lg:hidden p-1 rounded-md text-zinc-400 hover:text-zinc-100"
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <Badge variant="secondary" className="ml-auto bg-zinc-700 text-zinc-100">
                  {item.count}
                </Badge>
              )}
            </Link>
          ))}
        </nav>

        <div className="px-4 mt-8 space-y-1">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-md text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <Settings size={16} />
            <span className="font-medium">Settings</span>
          </Link>
          <button
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            <HelpCircle size={16} />
            <span className="font-medium">Help & Support</span>
          </button>
          <button
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            <LogOut size={16} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>

        <div className="border-t border-zinc-800 pt-4 mt-8 px-6">
          <div className="flex items-center gap-3">
            <Avatar size="sm" src={user.avatar} alt={user.name} />
            <div className="flex-1">
              <p className="font-medium text-sm text-white">{user.name}</p>
              <p className="text-zinc-400 text-xs">{user.email}</p>
            </div>
          </div>
          <div className="mt-4">
            <Badge variant="outline" className="text-zinc-300 border-zinc-700 px-2 py-1 text-xs">
              {user.plan} Plan
            </Badge>
          </div>
          <Link href="/upgrade" className="mt-4 block">
            <Button size="sm" variant="secondary" className="w-full justify-center bg-zinc-800 text-zinc-100 hover:bg-zinc-700">
              Upgrade to Pro <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>
      </aside>
      {isOpen && (
        <div
          className="fixed inset-0 bg-zinc-950/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  rightContent?: React.ReactNode;
  className?: string;
}

export function AppHeader({ title, subtitle, rightContent, className }: AppHeaderProps) {
  return (
    <header className={cn("sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4", className)}>
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-zinc-600 mt-0.5">{subtitle}</p>}
      </div>
      {rightContent && <div>{rightContent}</div>}
    </header>
  );
}

export function DemoBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center h-9">
      <p className="flex items-center gap-2">
        <span role="img" aria-label="lightning bolt">⚡</span> Demo Mode — Client Proof Pack Builder · Built with NEXUS OS
      </p>
      <Link href="/dashboard" className="text-blue-300 hover:underline">
        Go to Dashboard
      </Link>
    </div>
  );
}