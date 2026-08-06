'use client';

import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Layers,
  LogOut,
  Shield,
  Building2,
  Menu,
  X,
  LayoutDashboard,
  Inbox,
  TrendingUp,
  Sparkles,
  FileText,
  Settings,
} from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user as any;
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roleColors: Record<string, string> = {
    ADMIN: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    ANALYST: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    VIEWER: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  };

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Feedback Inbox', href: '/inbox', icon: Inbox },
    { label: 'Theme Trends', href: '/trends', icon: TrendingUp },
    { label: 'Ask LOOP (AI)', href: '/ask', icon: Sparkles, badge: 'RAG' },
    { label: 'VoC Reports', href: '/reports', icon: FileText },
  ];

  if (user?.role === 'ADMIN') {
    navItems.push({ label: 'Team Settings', href: '/settings', icon: Settings });
  }

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50 px-4 md:px-6">
      <div className="h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Toggle Button */}
          {user && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5" />}
            </button>
          )}

          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1.5">
                LOOP
                <span className="text-[10px] font-semibold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded uppercase">
                  AI Intelligence
                </span>
              </span>
            </div>
          </Link>

          {user?.workspaceName && (
            <div className="hidden sm:flex items-center gap-2 ml-4 pl-4 border-l border-slate-800 text-xs text-slate-400">
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-medium text-slate-200">{user.workspaceName}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          {user && (
            <div className="flex items-center gap-2 md:gap-3">
              <span className={`text-[11px] md:text-xs font-semibold px-2.5 py-1 rounded-full border ${roleColors[user.role] || roleColors.VIEWER}`}>
                <Shield className="w-3 h-3 inline mr-1" />
                {user.role}
              </span>

              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-200">{user.name}</span>
                <span className="text-[11px] text-slate-400">{user.email}</span>
              </div>

              <button
                onClick={async () => {
                  await signOut({ redirect: false });
                  window.location.href = '/login';
                }}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {user && mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800/80 py-3 space-y-1 bg-slate-950/95 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="px-3 pb-2 border-b border-slate-800/50 mb-2">
            <span className="text-xs font-semibold text-slate-200 block">{user.name}</span>
            <span className="text-[11px] text-slate-400 block">{user.email}</span>
          </div>

          <nav className="space-y-1 px-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
