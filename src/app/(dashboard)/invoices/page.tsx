'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  FileText,
  Search,
  ArrowUpRight,
  CheckCircle,
  Clock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CreditCard
} from 'lucide-react';

export default function InvoicesListPage() {
  const { invoices, payInvoice } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'Paid' | 'Pending' | 'Overdue'>('all');

  // Filter calculations
  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.subscriberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.subscriberId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || inv.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Factures</h2>
        <p className="text-on-surface-variant mt-1 text-sm font-medium">
          Gérez les factures d'eau, suivez les impayés et enregistrez les paiements clients.
        </p>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
          <input
            type="text"
            placeholder="Rechercher par ID de facture, nom, ID client..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-outline-variant/50 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 placeholder:text-on-surface-variant/60"
          />
        </div>
        <div className="flex border border-outline-variant/50 rounded-lg overflow-hidden bg-white">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 text-xs font-bold ${
              filterStatus === 'all' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            TOUT
          </button>
          <button
            onClick={() => setFilterStatus('Paid')}
            className={`px-4 py-2 text-xs font-bold border-l border-outline-variant/50 ${
              filterStatus === 'Paid' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            PAYÉ
          </button>
          <button
            onClick={() => setFilterStatus('Pending')}
            className={`px-4 py-2 text-xs font-bold border-l border-outline-variant/50 ${
              filterStatus === 'Pending' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            EN ATTENTE
          </button>
          <button
            onClick={() => setFilterStatus('Overdue')}
            className={`px-4 py-2 text-xs font-bold border-l border-outline-variant/50 ${
              filterStatus === 'Overdue' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            EN RETARD
          </button>
        </div>
      </div>

      {/* Invoices List Table */}
      <div className="bg-white rounded-xl border border-outline-variant custom-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant font-bold text-xs uppercase tracking-wider text-on-surface-variant">
                <th className="px-6 py-4">ID Facture</th>
                <th className="px-6 py-4">Abonné</th>
                <th className="px-6 py-4">Date de facturation</th>
                <th className="px-6 py-4">Date d'échéance</th>
                <th className="px-6 py-4">Consommation</th>
                <th className="px-6 py-4">Montant</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-sm">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-on-surface-variant text-sm">
                    Aucune facture trouvée.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-secondary">
                      <Link href={`/invoices/${inv.id}`} className="hover:underline flex items-center gap-1">
                        {inv.id} <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </td>
                    <td className="px-6 py-4 font-semibold text-on-surface">{inv.subscriberName}</td>
                    <td className="px-6 py-4 text-xs font-mono text-on-surface-variant">{inv.issueDate}</td>
                    <td className="px-6 py-4 text-xs font-mono text-on-surface-variant">{inv.dueDate}</td>
                    <td className="px-6 py-4 text-xs font-mono text-on-surface font-semibold">{inv.consumption.toFixed(1)} m³</td>
                    <td className="px-6 py-4 font-mono font-bold text-on-surface">{inv.totalAmount.toFixed(2)} FCFA</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                        inv.status === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : inv.status === 'Overdue'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {inv.status === 'Paid' ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : inv.status === 'Overdue' ? (
                          <AlertTriangle className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        {inv.status === 'Paid' ? 'Payé' : inv.status === 'Overdue' ? 'En retard' : 'En attente'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {inv.status === 'Pending' ? (
                        <button
                          onClick={() => payInvoice(inv.id)}
                          className="px-3 py-1 bg-secondary text-white rounded text-xs font-bold hover:opacity-90 flex items-center gap-1.5 ml-auto transition-opacity"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          Payer
                        </button>
                      ) : (
                        <Link
                          href={`/invoices/${inv.id}`}
                          className="text-xs text-on-surface-variant hover:text-secondary font-bold underline"
                        >
                          Détails
                        </Link>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container-lowest border-t border-outline-variant/60">
          <p className="text-xs text-on-surface-variant font-medium">
            Affichage de {filteredInvoices.length} sur {invoices.length} factures
          </p>
          <div className="flex gap-2">
            <button className="p-1.5 border border-outline-variant rounded hover:bg-surface-container transition-colors text-on-surface-variant disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-3 py-1 bg-secondary text-white rounded text-xs font-bold">1</button>
            <button className="p-1.5 border border-outline-variant rounded hover:bg-surface-container transition-colors text-on-surface-variant disabled:opacity-50" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
