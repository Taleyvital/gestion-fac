'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  ChevronRight,
  Printer,
  Wallet,
  Droplet,
  ArrowLeft,
  CheckCircle,
  QrCode
} from 'lucide-react';

export default function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { invoices, payInvoice } = useApp();

  const invoice = invoices.find((inv) => inv.id === id);

  if (!invoice) {
    return (
      <div className="p-8 max-w-lg mx-auto text-center space-y-4">
        <h2 className="text-xl font-bold text-error">Facture introuvable</h2>
        <p className="text-sm text-on-surface-variant">L'ID de facture {id} n'existe pas dans notre base de données.</p>
        <button
          onClick={() => router.push('/invoices')}
          className="px-4 py-2 bg-secondary text-white rounded-lg font-bold text-xs"
        >
          Retour aux factures
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 print:m-0 print:p-0">
      
      {/* Action Bar (Header) - Hidden when printing */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
        <div>
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-on-surface-variant text-xs font-semibold mb-1.5">
            <Link href="/invoices" className="hover:text-secondary transition-colors">
              Factures
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-bold">{invoice.id}</span>
          </nav>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Détails de la facture</h2>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2.5 border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors bg-white rounded-lg font-bold text-xs"
          >
            <Printer className="w-4 h-4 text-on-surface-variant" />
            Imprimer la facture
          </button>
          
          {invoice.status === 'Pending' && (
            <button
              onClick={() => payInvoice(invoice.id)}
              className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-white hover:opacity-95 transition-opacity rounded-lg font-bold text-xs shadow-sm"
            >
              <Wallet className="w-4 h-4" />
              Payer maintenant
            </button>
          )}
        </div>
      </div>

      {/* Invoice Sheet Card */}
      <div className="relative overflow-hidden bg-white border border-outline-variant rounded-xl shadow-sm print-container print:border-none print:shadow-none max-w-4xl mx-auto">
        
        {/* PAID Watermark */}
        {invoice.status === 'Paid' && (
          <div className="watermark absolute inset-0 flex items-center justify-center font-extrabold text-secondary pointer-events-none select-none select-all">
            PAYÉ
          </div>
        )}

        <div className="relative z-10 p-12 space-y-12">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary flex items-center justify-center rounded-lg text-white">
                  <Droplet className="w-7 h-7 fill-current text-white" />
                </div>
                <span className="text-2xl font-bold text-secondary tracking-tight">Gestion-fac</span>
              </div>
              <p className="text-on-surface-variant text-xs font-semibold">Gestion fiable des ressources en eau</p>
            </div>
            
            <div className="text-right space-y-1.5">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 ${
                invoice.status === 'Paid'
                  ? 'bg-green-100 text-green-700'
                  : invoice.status === 'Overdue'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {invoice.status === 'Paid' ? 'Payé' : invoice.status === 'Overdue' ? 'En retard' : 'En attente'}
              </span>
              <h3 className="text-xl font-bold text-on-surface">Facture #{invoice.id}</h3>
              <div className="flex flex-col text-on-surface-variant text-xs font-semibold font-mono space-y-0.5">
                <span>Date d'émission : {invoice.issueDate}</span>
                <span>Date d'échéance : {invoice.dueDate}</span>
              </div>
            </div>
          </div>

          {/* Customer Details columns */}
          <div className="grid grid-cols-2 gap-12 pt-6">
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/60 pb-1.5">
                De
              </h4>
              <div className="text-sm font-bold text-on-surface">Gestion-fac Utilities Ltd.</div>
              <div className="text-on-surface-variant text-xs font-semibold leading-relaxed">
                128 Tech Plaza, Sector 4<br />
                Metropolis City, MC 40210<br />
                billing@gestion-fac.io
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/60 pb-1.5">
                Facturer à
              </h4>
              <div className="text-sm font-bold text-on-surface">{invoice.subscriberName}</div>
              <div className="text-on-surface-variant text-xs font-semibold leading-relaxed">
                {invoice.customerAddress}<br />
                ID Client : {invoice.subscriberId}
              </div>
            </div>
          </div>

          {/* Consumption summary */}
          <div className="pt-4">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/60 pb-1.5 mb-3">
              Détail de la consommation
            </h4>
            <div className="bg-surface-container-low rounded-lg p-5 grid grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] text-on-surface-variant uppercase font-bold">Ancien index</span>
                <span className="text-xl font-extrabold font-mono text-on-surface mt-1">
                  {invoice.prevIndex.toFixed(1)} <span className="text-xs font-semibold text-on-surface-variant">m³</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-on-surface-variant uppercase font-bold">Nouvel index</span>
                <span className="text-xl font-extrabold font-mono text-on-surface mt-1">
                  {invoice.currIndex.toFixed(1)} <span className="text-xs font-semibold text-on-surface-variant">m³</span>
                </span>
              </div>
              <div className="flex flex-col border-l border-outline-variant pl-6">
                <span className="text-[10px] text-on-surface-variant uppercase font-bold">Consommation totale</span>
                <span className="text-xl font-extrabold font-mono text-secondary mt-1">
                  {invoice.consumption.toFixed(1)} <span className="text-xs font-semibold text-on-secondary-fixed-variant">m³</span>
                </span>
              </div>
            </div>
          </div>

          {/* Billing items table */}
          <div className="pt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th className="py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Description</th>
                  <th className="py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-center">Unité</th>
                  <th className="py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Prix/Unité</th>
                  <th className="py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant/40 text-xs font-semibold text-on-surface">
                {invoice.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-low/20 transition-colors">
                    <td className="py-4">
                      <div className="font-bold text-sm">{item.description}</div>
                      <div className="text-[10px] text-on-surface-variant mt-0.5">{item.detail}</div>
                    </td>
                    <td className="py-4 text-center font-mono">{item.unit}</td>
                    <td className="py-4 text-right font-mono">
                      {item.pricePerUnit !== null ? `${item.pricePerUnit.toFixed(2)} FCFA` : '-'}
                    </td>
                    <td className="py-4 text-right font-bold font-mono text-sm">{item.total.toFixed(2)} FCFA</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer details, Scan Code & Pricing Summary */}
          <div className="flex justify-between items-end border-t border-outline-variant pt-8 gap-8">
            <div className="flex gap-6 items-center flex-1 max-w-lg">
              <div className="p-2 border border-outline-variant rounded-lg bg-white shrink-0">
                <div className="w-20 h-20 bg-surface-container-highest flex items-center justify-center relative">
                  {/* Styled mock QR code */}
                  <QrCode className="w-16 h-16 text-on-surface-variant opacity-60" />
                </div>
                <p className="text-[9px] font-bold text-center mt-1 font-mono text-on-surface-variant uppercase tracking-wider">
                  Scanner pour vérifier
                </p>
              </div>
              <div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed font-semibold">
                  Les paiements peuvent être effectués par virement bancaire, paiement mobile ou carte de crédit. Les paiements en retard après la date d'échéance entraîneront une majoration administrative de 1,5% par mois. Merci de votre confiance.
                </p>
              </div>
            </div>

            <div className="w-64 space-y-2 text-xs font-semibold">
              <div className="flex justify-between text-on-surface-variant">
                <span>Sous-total</span>
                <span className="font-mono">{invoice.subtotal.toFixed(2)} FCFA</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>TVA (15%)</span>
                <span className="font-mono">{invoice.vat.toFixed(2)} FCFA</span>
              </div>
              <div className="flex justify-between py-3 border-t-2 border-primary text-primary mt-2">
                <span className="font-extrabold text-sm">Montant total</span>
                <span className="font-extrabold text-lg font-mono">{invoice.totalAmount.toFixed(2)} FCFA</span>
              </div>
            </div>
          </div>

          {/* Certified document footer & digital signature */}
          <div className="flex justify-between items-center opacity-45 pt-6 text-[10px] font-bold font-mono uppercase">
            <div>Document numérique certifié : ID-{invoice.id.split('-').join('')}</div>
            <div className="flex flex-col items-center">
              <div className="italic text-xs font-serif font-semibold text-on-surface lowercase">A. Facture Officiel</div>
              <div className="w-28 border-b border-on-surface mt-1"></div>
              <div className="text-[9px] mt-1 font-semibold">Signature autorisée</div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-on-surface-variant font-semibold mt-4 no-print">
        Des questions sur cette facture ? Contactez le support à{' '}
        <a className="text-secondary font-bold hover:underline" href="mailto:support@gestion-fac.io">
          support@gestion-fac.io
        </a>
      </div>
    </div>
  );
}
