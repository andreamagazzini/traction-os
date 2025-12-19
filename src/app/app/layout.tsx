'use client';

import { useEffect, useState, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getCurrentUser, logout, User } from '@/lib/db';
import { Button } from '@/components/ui';

export default function AppLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u) {
        router.push('/login');
      } else {
        setUser(u);
        setLoading(false);
      }
    });
  }, [router]);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-copper border-t-transparent rounded-full" />
      </div>
    );
  }

  const navItems = [
    { href: '/app', label: 'Lead Workflow', icon: '⚡' },
    { href: '/app/history', label: 'History', icon: '📋' },
    { href: '/app/profile', label: 'Profile', icon: '👤' },
  ];

  const isFounder = user?.role === 'founder';

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Sidebar */}
      <aside className="w-64 bg-british-green text-white flex flex-col">
        <div className="p-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/LXD Logo Transparent.png" alt="LXD" width={36} height={36} />
            <span className="font-bold text-lg">Traction OS</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4">
          <div className="mb-4 px-3 py-2 bg-white/10 rounded-lg">
            <p className="text-xs text-white/60 mb-1">
              {isFounder ? 'Founder Mode' : 'Leader Mode'}
            </p>
            <p className="text-sm font-medium truncate">{user?.companyName}</p>
          </div>
          
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    pathname === item.href ? 'bg-copper text-white' : 'hover:bg-white/10'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-copper rounded-full flex items-center justify-center text-sm font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-white/60 truncate">{user?.email}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full text-white/70 hover:text-white hover:bg-white/10" onClick={handleLogout}>
            Sign out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Persona-specific banner */}
          <div className={`mb-6 p-4 rounded-xl ${isFounder ? 'bg-copper/10 border border-copper/20' : 'bg-mint/10 border border-mint/20'}`}>
            <p className="text-sm text-bistro-brown">
              {isFounder 
                ? '🚀 Focus: Systematize your GTM and build predictable deal flow'
                : '📊 Focus: Build strategic validity and board-ready justifications'
              }
            </p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
