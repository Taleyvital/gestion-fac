'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  Users,
  Gauge,
  FileText,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Plus,
  ArrowUpRight,
  Clock,
  BarChart2,
  Inbox
} from 'lucide-react';

export default function Home() {
  const { subscribers, readings, invoices, alerts } = useApp();
  const [activeTab, setActiveTab] = useState<'readings' | 'invoices'>('readings');

  // KPI Calculations — 100% from live Supabase data
  const totalSubscribers = subscribers.length;
  const activeMeters = subscribers.filter(s => s.status === 'Active').length;
  const invoicesCount = invoices.length;

  const totalRevenueVal = invoices
    .filter(i => i.status === 'Paid')
    .reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalRevenue = totalRevenueVal >= 1000
    ? `${(totalRevenueVal / 1000).toFixed(1)}k FCFA`
    : `${totalRevenueVal.toFixed(2)} FCFA`;

  const outstandingVal = invoices
    .filter(i => i.status !== 'Paid')
    .reduce((acc, inv) => acc + inv.totalAmount, 0);
  const outstanding = outstandingVal >= 1000
    ? `${(outstandingVal / 1000).toFixed(1)}k FCFA`
    : `${outstandingVal.toFixed(2)} FCFA`;

  const paidInvoicesCount = invoices.filter(i => i.status === 'Paid').length;
  const paidRate = invoicesCount > 0 ? Math.round((paidInvoicesCount / invoicesCount) * 100) : 0;

  const recentPayments = invoices.filter(i => i.status === 'Paid').slice(0, 3);

  const pendingCount = invoices.filter(i => i.status === 'Pending').length;
  const overdueCount = invoices.filter(i => i.status === 'Overdue').length;

  const paidPct = invoicesCount > 0 ? Math.round((paidInvoicesCount / invoicesCount) * 100) : 0;
  const pendingPct = invoicesCount > 0 ? Math.round((pendingCount / invoicesCount) * 100) : 0;
  const overduePct = invoicesCount > 0 ? Math.round((overdueCount / invoicesCount) * 100) : 0;

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Vue d'ensemble du système</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Suivi en temps réel de l'infrastructure de l'eau et des performances de facturation.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-high text-on-surface px-4 py-2.5 rounded-lg font-semibold text-xs flex items-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <Calendar className="w-4 h-4 text-on-surface-variant" />
            {new Date().getFullYear()}
          </button>
          <Link href="/meter-readings" className="bg-secondary text-white px-4 py-2.5 rounded-lg font-semibold text-xs flex items-center gap-2 hover:opacity-95 shadow-sm transition-opacity">
            <Plus className="w-4 h-4" />
            Créer une facture
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <Users className="w-5 h-5 text-secondary" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Total abonnés</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{totalSubscribers}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <Gauge className="w-5 h-5 text-secondary" />
            </div>
            {activeMeters > 0 && (
              <span className="text-secondary font-bold text-xs flex items-center gap-1 bg-secondary/10 px-1.5 py-0.5 rounded">
                <CheckCircle className="w-3 h-3 text-secondary fill-current" />
              </span>
            )}
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Compteurs actifs</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{activeMeters}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <FileText className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-on-surface-variant text-xs font-medium">Total</span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Factures émises</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{invoicesCount}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <DollarSign className="w-5 h-5 text-secondary" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Revenu total</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{totalRevenue}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-error-container/20 text-error rounded-lg">
              <AlertTriangle className="w-5 h-5 text-error" />
            </div>
            {outstandingVal > 0 && (
              <span className="text-error font-bold text-xs bg-error-container/40 px-2 py-0.5 rounded">Priorité</span>
            )}
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Impayés</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-error">{outstanding}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <CheckCircle className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-on-surface-variant text-xs font-semibold font-mono">Taux {paidRate}%</span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Factures payées</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{paidInvoicesCount}</h3>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoice Status Donut */}
        <div className="lg:col-span-1 bg-white border border-outline-variant rounded-xl p-6 custom-shadow flex flex-col justify-between">
          <h4 className="font-bold text-base text-on-surface">Répartition des factures</h4>

          <div className="flex flex-col items-center justify-center my-6">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle cx="50%" cy="50%" fill="none" r="38%" stroke="#e0e3e5" strokeWidth="12" />
                {invoicesCount > 0 && (
                  <>
                    <circle cx="50%" cy="50%" fill="none" r="38%" stroke="#006a61" strokeWidth="12"
                      strokeDasharray={`${(paidPct / 100) * 240} 240`} />
                    <circle cx="50%" cy="50%" fill="none" r="38%" stroke="#f59e0b" strokeWidth="12"
                      strokeDasharray={`${(pendingPct / 100) * 240} 240`}
                      strokeDashoffset={`-${(paidPct / 100) * 240}`} />
                    <circle cx="50%" cy="50%" fill="none" r="38%" stroke="#ba1a1a" strokeWidth="12"
                      strokeDasharray={`${(overduePct / 100) * 240} 240`}
                      strokeDashoffset={`-${((paidPct + pendingPct) / 100) * 240}`} />
                  </>
                )}
              </svg>
              <div className="absolute text-center">
                <p className="text-2xl font-extrabold font-mono text-on-surface">{invoicesCount}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">Total</p>
              </div>
            </div>
          </div>

          {invoicesCount === 0 ? (
            <p className="text-xs text-on-surface-variant text-center">Aucune facture émise.</p>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-medium"><div className="w-3 h-3 rounded-full bg-secondary"></div> Payé</div>
                <span className="font-bold font-mono">{paidPct}% ({paidInvoicesCount})</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-medium"><div className="w-3 h-3 rounded-full bg-amber-400"></div> En attente</div>
                <span className="font-bold font-mono">{pendingPct}% ({pendingCount})</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-medium"><div className="w-3 h-3 rounded-full bg-error"></div> En retard</div>
                <span className="font-bold font-mono">{overduePct}% ({overdueCount})</span>
              </div>
            </div>
          )}
        </div>

        {/* Recent Activity lists */}
        <div className="lg:col-span-2 bg-white border border-outline-variant rounded-xl overflow-hidden custom-shadow">
          <div className="flex border-b border-outline-variant bg-surface-container-low/50">
            <button
              onClick={() => setActiveTab('readings')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'readings'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Derniers relevés
            </button>
            <button
              onClick={() => setActiveTab('invoices')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'invoices'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Dernières factures
            </button>
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'readings' ? (
              readings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-on-surface-variant gap-3">
                  <BarChart2 className="w-10 h-10 opacity-30" />
                  <p className="text-sm font-medium">Aucun relevé de compteur enregistré.</p>
                  <Link href="/meter-readings" className="text-xs font-bold text-secondary hover:underline">Ajouter un relevé →</Link>
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant tracking-wider font-bold border-b border-outline-variant">
                    <tr>
                      <th className="px-6 py-3.5">Abonné</th>
                      <th className="px-6 py-3.5">ID Compteur</th>
                      <th className="px-6 py-3.5">Relevé (m³)</th>
                      <th className="px-6 py-3.5 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high">
                    {readings.slice(0, 4).map((reading) => (
                      <tr key={reading.id} className="hover:bg-surface-container-low/40 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">
                            {reading.subscriberName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-sm font-semibold text-on-surface">{reading.subscriberName}</span>
                        </td>
                        <td className="px-6 py-4 text-xs font-mono text-on-surface-variant">{reading.meterId}</td>
                        <td className="px-6 py-4 text-sm font-bold font-mono">{reading.currIndex.toFixed(1)}</td>
                        <td className="px-6 py-4 text-xs text-on-surface-variant text-right font-medium">{reading.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : (
              invoices.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-on-surface-variant gap-3">
                  <Inbox className="w-10 h-10 opacity-30" />
                  <p className="text-sm font-medium">Aucune facture générée pour le moment.</p>
                  <Link href="/meter-readings" className="text-xs font-bold text-secondary hover:underline">Créer une facture →</Link>
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant tracking-wider font-bold border-b border-outline-variant">
                    <tr>
                      <th className="px-6 py-3.5">ID Facture</th>
                      <th className="px-6 py-3.5">Abonné</th>
                      <th className="px-6 py-3.5">Montant</th>
                      <th className="px-6 py-3.5">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high">
                    {invoices.slice(0, 4).map((inv) => (
                      <tr key={inv.id} className="hover:bg-surface-container-low/40 transition-colors">
                        <td className="px-6 py-4 text-xs font-bold font-mono text-secondary">
                          <Link href={`/invoices/${inv.id}`} className="hover:underline flex items-center gap-1">
                            {inv.id} <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-on-surface">{inv.subscriberName}</td>
                        <td className="px-6 py-4 text-sm font-bold font-mono">{inv.totalAmount.toFixed(2)} FCFA</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            inv.status === 'Paid' ? 'bg-green-100 text-green-700'
                            : inv.status === 'Overdue' ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                          }`}>
                            {inv.status === 'Paid' ? 'Payé' : inv.status === 'Overdue' ? 'En retard' : 'En attente'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            )}
          </div>

          <div className="p-4 border-t border-outline-variant text-center bg-surface-container-lowest">
            {activeTab === 'readings' ? (
              <Link href="/meter-readings" className="text-secondary font-bold text-xs uppercase tracking-wider hover:underline">
                Voir tous les relevés
              </Link>
            ) : (
              <Link href="/invoices" className="text-secondary font-bold text-xs uppercase tracking-wider hover:underline">
                Voir toutes les factures
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Payments & Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
          <h4 className="font-bold text-base text-on-surface">Derniers paiements reçus</h4>
          <div className="space-y-3">
            {recentPayments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-on-surface-variant gap-2">
                <Inbox className="w-8 h-8 opacity-30" />
                <p className="text-xs font-medium">Aucun paiement reçu pour le moment.</p>
              </div>
            ) : (
              recentPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3.5 bg-surface-container-lowest border border-outline-variant rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-secondary-container/55 text-on-secondary-container rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-on-secondary-container fill-current" />
                    </div>
                    <div>
                      <Link href={`/invoices/${payment.id}`} className="text-xs font-extrabold font-mono text-secondary hover:underline">
                        {payment.id}
                      </Link>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold mt-0.5">{payment.subscriberName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-secondary font-mono">+{payment.totalAmount.toFixed(2)} FCFA</p>
                    <p className="text-[10px] text-on-surface-variant flex items-center gap-1 justify-end font-semibold mt-0.5">
                      <Clock className="w-3.5 h-3.5" /> Reçu
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-on-surface">Alertes d'infrastructure</h4>
            {alerts.length > 0 && (
              <span className="bg-error-container text-error text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                {alerts.length} Alerte{alerts.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center text-xs text-green-700 font-medium">
                ✓ Tous les systèmes fonctionnent normalement.
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className={`flex gap-3 p-3.5 rounded-lg border ${
                  alert.severity === 'critical'
                    ? 'bg-error-container/20 border-error/15'
                    : 'bg-surface-container-low border-outline-variant'
                }`}>
                  <AlertTriangle className={`w-5 h-5 shrink-0 ${alert.severity === 'critical' ? 'text-error' : 'text-on-surface-variant'}`} />
                  <div>
                    <p className={`text-xs font-bold ${alert.severity === 'critical' ? 'text-error' : 'text-on-surface'}`}>{alert.title}</p>
                    <p className="text-[11px] text-on-surface-variant leading-normal mt-0.5">{alert.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
