'use client';

import React from 'react';
import { CreditCard, Edit3, Droplet, Building2, Check, ArrowRight } from 'lucide-react';

export default function TariffsPage() {
  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Tarifs & Forfaits</h2>
        <p className="text-on-surface-variant mt-1 text-sm font-medium">
          Gérez les plans tarifaires, les taxes et les tranches de facturation de l'eau.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Standard Residential */}
        <div className="bg-white rounded-2xl border border-outline-variant shadow-lg overflow-hidden flex flex-col relative transition-transform hover:-translate-y-1 hover:shadow-xl">
          <div className="h-2 bg-secondary w-full absolute top-0"></div>
          <div className="p-8 flex-1">
            <div className="flex items-center gap-3 text-secondary mb-4">
              <div className="p-3 bg-secondary-container rounded-xl">
                <Droplet className="w-6 h-6 text-on-secondary-container" />
              </div>
              <h3 className="text-xl font-bold text-on-surface">Résidentiel Standard</h3>
            </div>
            <p className="text-sm text-on-surface-variant font-medium mb-6">
              Idéal pour les foyers et petits logements avec une consommation régulière.
            </p>
            <div className="flex items-end gap-2 mb-8">
              <span className="text-4xl font-extrabold font-mono text-on-surface">1.25</span>
              <span className="text-sm font-bold text-on-surface-variant mb-1.5">FCFA / m³</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm font-semibold text-on-surface">Frais de service mensuels: 15.00 FCFA</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm font-semibold text-on-surface">Taxe (TVA) applicable: 15%</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-sm font-semibold text-on-surface">Tranche 1: 0 - 50 m³ (1.25 FCFA)</span>
              </div>
              <div className="flex items-start gap-3 opacity-60">
                <Check className="w-5 h-5 text-on-surface-variant shrink-0" />
                <span className="text-sm font-semibold text-on-surface-variant">Majoration +20% au-delà de 50 m³</span>
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-outline-variant bg-surface-container-lowest">
            <button className="w-full py-3 px-4 bg-white border-2 border-secondary text-secondary rounded-xl font-bold text-sm hover:bg-secondary hover:text-white transition-colors flex items-center justify-center gap-2">
              <Edit3 className="w-4 h-4" /> Modifier ce tarif
            </button>
          </div>
        </div>

        {/* Commercial & Industrial */}
        <div className="bg-inverse-surface rounded-2xl border border-outline-variant shadow-lg overflow-hidden flex flex-col relative transition-transform hover:-translate-y-1 hover:shadow-xl text-inverse-on-surface">
          <div className="h-2 bg-[#4fdbc8] w-full absolute top-0"></div>
          <div className="absolute top-6 right-6">
            <span className="bg-[#4fdbc8]/20 text-[#4fdbc8] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Populaire
            </span>
          </div>
          <div className="p-8 flex-1">
            <div className="flex items-center gap-3 text-[#4fdbc8] mb-4">
              <div className="p-3 bg-[#4fdbc8]/20 rounded-xl">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-inverse-on-surface">Commercial / Industriel</h3>
            </div>
            <p className="text-sm text-inverse-on-surface/70 font-medium mb-6">
              Destiné aux entreprises et industries nécessitant de gros volumes d'eau.
            </p>
            <div className="flex items-end gap-2 mb-8">
              <span className="text-4xl font-extrabold font-mono text-inverse-on-surface">0.85</span>
              <span className="text-sm font-bold text-inverse-on-surface/70 mb-1.5">FCFA / m³</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#4fdbc8] shrink-0" />
                <span className="text-sm font-semibold text-inverse-on-surface">Frais de service mensuels: 50.00 FCFA</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#4fdbc8] shrink-0" />
                <span className="text-sm font-semibold text-inverse-on-surface">Taxe (TVA) applicable: 15%</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#4fdbc8] shrink-0" />
                <span className="text-sm font-semibold text-inverse-on-surface">Volume illimité à prix fixe</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#4fdbc8] shrink-0" />
                <span className="text-sm font-semibold text-inverse-on-surface">Support technique prioritaire 24/7</span>
              </div>
            </div>
          </div>
          <div className="p-6 border-t border-inverse-on-surface/10 bg-inverse-on-surface/5">
            <button className="w-full py-3 px-4 bg-[#4fdbc8] text-[#003732] rounded-xl font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2">
              <Edit3 className="w-4 h-4" /> Modifier ce tarif
            </button>
          </div>
        </div>

        {/* Custom Plan Area */}
        <div className="bg-surface-container-low rounded-2xl border-2 border-dashed border-outline-variant flex flex-col items-center justify-center text-center p-8 transition-colors hover:bg-surface-container hover:border-secondary/50 cursor-pointer min-h-[400px]">
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
            <CreditCard className="w-8 h-8 text-on-surface-variant" />
          </div>
          <h3 className="text-lg font-bold text-on-surface">Créer un forfait personnalisé</h3>
          <p className="text-sm text-on-surface-variant mt-2 max-w-[200px] mb-6">
            Configurez des tarifs spécifiques pour des institutions ou projets spéciaux.
          </p>
          <span className="text-secondary font-bold text-sm flex items-center gap-1 group">
            Nouveau tarif <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>

      </div>
    </div>
  );
}
