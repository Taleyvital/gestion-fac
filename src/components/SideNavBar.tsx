'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Gauge,
  FileEdit,
  CreditCard,
  FileText,
  Wallet,
  BarChart2,
  User,
  Settings,
  Droplet
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SideNavBar: React.FC = () => {
  const pathname = usePathname();

  const mainNavItems: NavItem[] = [
    { name: 'Tableau de bord', href: '/', icon: LayoutDashboard },
    { name: 'Abonnés', href: '/subscribers', icon: Users },
    { name: 'Compteurs d\'eau', href: '/meters', icon: Gauge },
    { name: 'Relevés', href: '/meter-readings', icon: FileEdit },
    { name: 'Tarifs', href: '/tariffs', icon: CreditCard },
    { name: 'Factures', href: '/invoices', icon: FileText },
    { name: 'Paiements', href: '/payments', icon: Wallet },
    { name: 'Rapports', href: '/reports', icon: BarChart2 }
  ];

  const bottomNavItems: NavItem[] = [
    { name: 'Utilisateurs', href: '#', icon: User },
    { name: 'Paramètres', href: '#', icon: Settings }
  ];

  const isLinkActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container-lowest border-r border-outline-variant z-50 flex flex-col p-4 gap-2 no-print">
      {/* Brand Section */}
      <div className="mb-8 px-2 flex items-center gap-3">
        <div className="w-10 h-10 bg-secondary flex items-center justify-center rounded-lg text-white">
          <Droplet className="w-6 h-6 fill-current text-white" />
        </div>
        <div>
          <h1 className="font-sans text-lg font-bold text-secondary leading-none">Gestion-fac</h1>
          <p className="text-on-surface-variant text-[11px] uppercase tracking-wider font-semibold mt-0.5">Gestion de l'Eau</p>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
        {mainNavItems.map((item) => {
          const active = isLinkActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-lg font-sans text-sm font-medium transition-all duration-150 ease-in-out ${
                active
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Nav */}
      <div className="mt-auto border-t border-outline-variant pt-4 flex flex-col gap-1">
        {bottomNavItems.map((item) => {
          const active = isLinkActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-lg font-sans text-sm font-medium transition-all duration-150 ease-in-out ${
                active
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
export default SideNavBar;
