'use client';

import React, { useState } from 'react';
import { Search, Bell, Building, Check, User, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TopAppBar: React.FC = () => {
  const { alerts, deleteAlert, signOut, user } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);

  const criticalAlerts = alerts.filter(a => a.severity === 'critical');

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-surface border-b border-outline-variant flex justify-between items-center px-8 no-print">
      {/* Search Bar */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 h-10 placeholder:text-on-surface-variant/70"
            placeholder="Rechercher compteurs, abonnés ou factures..."
            type="text"
          />
        </div>
      </div>

      {/* Action Items & Profile */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors relative text-on-surface-variant hover:text-on-surface"
          >
            <Bell className="w-5 h-5" />
            {criticalAlerts.length > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border border-surface"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-outline-variant rounded-xl shadow-lg p-4 z-50">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-outline-variant">
                <span className="font-bold text-sm">Notifications Système</span>
                <span className="text-xs bg-error-container text-error px-2 py-0.5 rounded-full font-bold uppercase">
                  {criticalAlerts.length} Critique{criticalAlerts.length > 1 ? 's' : ''}
                </span>
              </div>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {alerts.length === 0 ? (
                  <p className="text-xs text-on-surface-variant text-center py-4">Aucune alerte d'infrastructure active.</p>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-2.5 rounded-lg border text-xs flex gap-2 ${
                        alert.severity === 'critical'
                          ? 'bg-error-container/20 border-error/10 text-on-surface'
                          : 'bg-surface-container-low border-outline-variant text-on-surface'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-bold leading-tight">{alert.title}</p>
                        <p className="text-on-surface-variant mt-0.5 leading-normal">{alert.description}</p>
                      </div>
                      <button
                        onClick={() => deleteAlert(alert.id)}
                        className="text-on-surface-variant hover:text-secondary h-fit self-start p-0.5 rounded hover:bg-surface-container-high"
                        title="Ignorer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Domain Selection */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant hover:text-on-surface">
          <Building className="w-5 h-5" />
        </button>

        {/* Divider */}
        <div className="h-8 w-[1px] bg-outline-variant mx-1"></div>

        {/* User Card */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold leading-none group-hover:text-secondary transition-colors">
              {user?.user_metadata?.username || 'Responsable Admin'}
            </p>
            <p className="text-[11px] text-on-surface-variant mt-1">{user?.email || 'admin@gestion-fac.io'}</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-high flex items-center justify-center text-on-surface-variant group-hover:border-secondary group-hover:text-secondary transition-colors">
            <User className="w-5 h-5" />
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={signOut}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-error-container/20 text-error hover:bg-error-container transition-colors ml-2"
          title="Se déconnecter"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
export default TopAppBar;
