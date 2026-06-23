'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  PieChart,
  TrendingUp,
  Download,
  Calendar,
  Inbox
} from 'lucide-react';

export default function ReportsPage() {
  const { invoices, readings, subscribers } = useApp();

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalPending = invoices.filter(i => i.status === 'Pending').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalOverdue = invoices.filter(i => i.status === 'Overdue').reduce((acc, curr) => acc + curr.totalAmount, 0);
  const totalBilled = totalRevenue + totalPending + totalOverdue;
  const collectionRate = totalBilled > 0 ? ((totalRevenue / totalBilled) * 100).toFixed(1) : '0.0';

  const totalConsumption = readings.reduce((acc, r) => acc + r.consumption, 0);
  const avgConsumption = readings.length > 0 ? (totalConsumption / readings.length).toFixed(1) : '0.0';

  const hasData = invoices.length > 0;

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Rapports & Analyses</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Visualisez les performances financières et opérationnelles de l'infrastructure.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-outline-variant rounded-lg font-semibold text-xs bg-white hover:bg-surface-container transition-colors text-on-surface">
            <Calendar className="w-4 h-4 text-on-surface-variant" /> {new Date().getFullYear()}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 shadow-sm transition-all">
            <Download className="w-4 h-4" /> Exporter PDF
          </button>
        </div>
      </div>

      {/* KPI Summary row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-outline-variant shadow-sm p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Abonnés</p>
          <p className="text-2xl font-extrabold font-mono">{subscribers.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-outline-variant shadow-sm p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Relevés enregistrés</p>
          <p className="text-2xl font-extrabold font-mono">{readings.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-outline-variant shadow-sm p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Consommation moy.</p>
          <p className="text-2xl font-extrabold font-mono">{avgConsumption} m³</p>
        </div>
        <div className="bg-white rounded-xl border border-outline-variant shadow-sm p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Factures émises</p>
          <p className="text-2xl font-extrabold font-mono">{invoices.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Main chart area */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-outline-variant shadow-sm p-8 min-h-[300px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-bold text-lg">Historique des encaissements</h3>
                <p className="text-xs text-on-surface-variant font-medium mt-1">Basé sur les factures payées</p>
              </div>
            </div>

            {!hasData ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-on-surface-variant">
                <Inbox className="w-12 h-12 opacity-25" />
                <p className="text-sm font-medium">Aucune donnée financière disponible.</p>
                <p className="text-xs opacity-70">Les graphiques apparaîtront une fois que des factures auront été générées.</p>
              </div>
            ) : (
              <div className="flex-1 space-y-3 mt-4">
                {invoices.filter(i => i.status === 'Paid').slice(0, 6).map((inv) => {
                  const maxAmount = Math.max(...invoices.filter(i => i.status === 'Paid').map(i => i.totalAmount), 1);
                  const barWidth = Math.round((inv.totalAmount / maxAmount) * 100);
                  return (
                    <div key={inv.id} className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-on-surface-variant w-28 shrink-0 truncate">{inv.id}</span>
                      <div className="flex-1 bg-surface-container-low rounded-full h-4 overflow-hidden">
                        <div
                          style={{ width: `${barWidth}%` }}
                          className="h-full bg-secondary rounded-full transition-all duration-500"
                        />
                      </div>
                      <span className="text-xs font-bold font-mono w-28 text-right shrink-0">{inv.totalAmount.toFixed(0)} FCFA</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Financial Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-inverse-surface text-inverse-on-surface rounded-2xl p-8 shadow-xl">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-[#4fdbc8]" /> Bilan Financier
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold opacity-70 mb-1">Total Facturé</p>
                <p className="text-2xl font-extrabold font-mono">{totalBilled.toFixed(2)} FCFA</p>
              </div>

              <div className="h-[1px] bg-inverse-on-surface/10 w-full"></div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="w-2 h-2 rounded-full bg-[#4fdbc8] inline-block mr-2"></div>
                  <span className="text-sm font-semibold opacity-90">Payé</span>
                </div>
                <span className="font-mono font-bold">{totalRevenue.toFixed(2)} FCFA</span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="w-2 h-2 rounded-full bg-amber-400 inline-block mr-2"></div>
                  <span className="text-sm font-semibold opacity-90">En attente</span>
                </div>
                <span className="font-mono font-bold">{totalPending.toFixed(2)} FCFA</span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="w-2 h-2 rounded-full bg-red-400 inline-block mr-2"></div>
                  <span className="text-sm font-semibold opacity-90">En retard</span>
                </div>
                <span className="font-mono font-bold">{totalOverdue.toFixed(2)} FCFA</span>
              </div>
            </div>
          </div>

          {/* Collection Rate Card */}
          <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-full border-4 border-secondary flex items-center justify-center shrink-0">
              <span className="text-sm font-extrabold font-mono">{collectionRate}%</span>
            </div>
            <div>
              <p className="font-bold text-on-surface">Taux de recouvrement</p>
              <p className="text-xs text-on-surface-variant font-medium mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-secondary" />
                {totalBilled > 0 ? `${collectionRate}% des factures encaissées` : 'Aucune donnée'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
