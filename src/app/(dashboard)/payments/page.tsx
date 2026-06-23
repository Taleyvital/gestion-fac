'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Wallet,
  Search,
  Download,
  Filter,
  CheckCircle,
  Clock,
  Building,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';

export default function PaymentsPage() {
  const { invoices } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Get paid invoices
  const payments = invoices.filter(i => i.status === 'Paid');

  // Filter based on search
  const filteredPayments = payments.filter(p => 
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.subscriberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.subscriberId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCollected = payments.reduce((acc, curr) => acc + curr.totalAmount, 0);

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Paiements</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Historique complet et suivi des encaissements.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-outline-variant rounded-lg font-semibold text-xs bg-white hover:bg-surface-container transition-colors text-on-surface">
            <Filter className="w-4 h-4 text-on-surface-variant" /> Filtrer
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 shadow-sm transition-all">
            <Download className="w-4 h-4" /> Exporter CSV
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-6">
          <div className="p-4 bg-green-50 rounded-xl text-green-600">
            <Wallet className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-1">Total encaissé</p>
            <h3 className="text-3xl font-extrabold font-mono text-on-surface">{totalCollected.toFixed(2)} FCFA</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-6">
          <div className="p-4 bg-surface-container rounded-xl text-secondary">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-1">Transactions réussies</p>
            <h3 className="text-3xl font-extrabold font-mono text-on-surface">{payments.length}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-6">
          <div className="p-4 bg-surface-container-high rounded-xl text-on-surface">
            <Building className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mb-1">Transferts bancaires</p>
            <h3 className="text-3xl font-extrabold font-mono text-on-surface">100%</h3>
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
          <input
            type="text"
            placeholder="Rechercher par ID transaction, abonné..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-outline-variant/50 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant font-bold text-[11px] uppercase tracking-wider text-on-surface-variant">
                <th className="px-6 py-4">ID Transaction</th>
                <th className="px-6 py-4">Date de paiement</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Méthode</th>
                <th className="px-6 py-4 text-right">Montant</th>
                <th className="px-6 py-4 text-center">Reçu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-sm">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-on-surface-variant">
                    Aucun paiement trouvé.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment, i) => (
                  <tr key={i} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-secondary">
                      <Link href={`/invoices/${payment.id}`} className="hover:underline">
                        TXN-{payment.id.replace('INV-', '')}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-on-surface-variant flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      {payment.dueDate} {/* Mock date since paid date not strictly tracked */}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-on-surface">{payment.subscriberName}</p>
                      <p className="text-[11px] text-on-surface-variant">{payment.subscriberId}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-surface-container text-on-surface-variant">
                        <CreditCard className="w-3.5 h-3.5" /> Mobile Money
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-on-surface">
                      {payment.totalAmount.toFixed(2)} FCFA
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Link href={`/invoices/${payment.id}`} className="text-secondary hover:text-secondary/80 hover:underline text-xs font-bold">
                        Voir
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
