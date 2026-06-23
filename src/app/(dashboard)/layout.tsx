'use client';

import React, { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";
import { Droplet } from 'lucide-react';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, isLoadingAuth } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isLoadingAuth && !user) {
      router.push('/login');
    }
  }, [user, isLoadingAuth, router]);

  if (isLoadingAuth || !user) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-surface">
        <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-2xl text-white mb-6 animate-pulse shadow-xl">
          <Droplet className="w-10 h-10 fill-current text-white" />
        </div>
        <p className="text-on-surface-variant font-bold text-sm tracking-widest uppercase">Vérification de session...</p>
      </div>
    );
  }

  return (
    <>
      <SideNavBar />
      <div className="ml-64 min-h-screen flex flex-col bg-surface print:m-0 print:p-0">
        <TopAppBar />
        <main className="flex-1 print:m-0 print:p-0">
          {children}
        </main>
      </div>
    </>
  );
}
