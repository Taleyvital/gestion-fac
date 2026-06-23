'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  FileEdit,
  PlusCircle,
  History,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  MoreVertical,
  SlidersHorizontal
} from 'lucide-react';

export default function MeterReadingsPage() {
  const { subscribers, readings, addMeterReading } = useApp();

  // Selection state
  const [selectedSubId, setSelectedSubId] = useState('');
  const [readingDate, setReadingDate] = useState('');
  const [currIndexInput, setCurrIndexInput] = useState('');

  // Form helpers
  const selectedSub = subscribers.find((s) => s.id === selectedSubId);
  const prevIndex = selectedSub ? selectedSub.prevIndex : 0;
  const meterId = selectedSub ? selectedSub.meterId : 'Sélectionner un abonné...';

  // Calculations
  const currIndex = parseFloat(currIndexInput) || 0;
  const consumption = currIndexInput !== '' ? currIndex - prevIndex : 0;
  const isMismatch = currIndexInput !== '' && consumption < 0;

  // Toast
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    // Set default date to today
    setReadingDate(new Date().toISOString().split('T')[0]);
  }, []);

  const handleSubscriberChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSubId(e.target.value);
    setCurrIndexInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubId || currIndexInput === '') {
      alert('Veuillez sélectionner un abonné et saisir un index actuel.');
      return;
    }

    if (isMismatch) {
      alert('Le nouvel index doit être supérieur ou égal à l\'ancien index.');
      return;
    }

    const success = await addMeterReading({
      subscriberId: selectedSubId,
      readingDate,
      currIndex: parseFloat(currIndexInput)
    });

    if (success) {
      // Trigger sliding toast success
      setShowToast(true);
      setCurrIndexInput('');
      setSelectedSubId('');

      // Auto-hide toast after 3 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } else {
      alert('Échec de l\'enregistrement du relevé. Veuillez réessayer.');
    }
  };

  // Filter history based on selected subscriber
  const displayedReadings = selectedSubId
    ? readings.filter((r) => r.subscriberId === selectedSubId)
    : readings;

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Relevés de compteurs</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Enregistrez et suivez les indices de consommation d'eau pour les abonnés actifs.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2.5 bg-white border border-outline-variant/30 text-on-surface rounded-lg font-semibold text-xs flex items-center gap-2 hover:bg-surface-container transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-on-surface-variant" />
            Importation en masse
          </button>
          <Link
            href="/subscribers"
            className="px-4 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs flex items-center gap-2 shadow-sm hover:opacity-95 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            Nouvel abonné
          </Link>
        </div>
      </div>

      {/* Main Form & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Readings Registration Form */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="p-4 border-b border-outline-variant bg-surface-container-low/60 flex items-center justify-between">
            <h3 className="font-bold text-sm text-secondary flex items-center gap-2">
              <FileEdit className="w-4.5 h-4.5 text-secondary" />
              Enregistrer un nouveau relevé
            </h3>
            <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider font-mono">
              ID FORMULAIRE: MR-2026-901
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Subscriber selection */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Recherche/Sélection d'abonné
                </label>
                <select
                  required
                  value={selectedSubId}
                  onChange={handleSubscriberChange}
                  className="w-full rounded-lg border border-outline-variant/60 text-sm py-2.5 px-3 bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none"
                >
                  <option value="" disabled>Rechercher par nom ou numéro de compte...</option>
                  {subscribers.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name} ({sub.id}) - Plan {sub.tariff} [Ancien index: {sub.prevIndex} m³]
                    </option>
                  ))}
                </select>
              </div>

              {/* Meter number */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Numéro de compteur
                </label>
                <input
                  type="text"
                  readOnly
                  value={meterId}
                  className="w-full rounded-lg border border-outline-variant/40 bg-surface-container-low text-sm py-2.5 px-3 text-on-surface-variant font-medium outline-none cursor-not-allowed"
                />
              </div>

              {/* Reading Date */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Date de relevé
                </label>
                <input
                  type="date"
                  required
                  value={readingDate}
                  onChange={(e) => setReadingDate(e.target.value)}
                  className="w-full rounded-lg border border-outline-variant/60 text-sm py-2.5 px-3 bg-surface-container-lowest focus:ring-2 focus:ring-secondary/20 outline-none font-mono"
                />
              </div>

              {/* Previous Index */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Ancien index (m³)
                </label>
                <input
                  type="number"
                  readOnly
                  value={selectedSubId ? prevIndex : ''}
                  placeholder="0.0"
                  className="w-full rounded-lg border border-outline-variant/40 bg-surface-container-low text-sm py-2.5 px-3 text-secondary font-bold font-mono outline-none cursor-not-allowed"
                />
              </div>

              {/* Current Index */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Nouvel index (m³) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  disabled={!selectedSubId}
                  value={currIndexInput}
                  onChange={(e) => setCurrIndexInput(e.target.value)}
                  placeholder="0.0"
                  className="w-full rounded-lg border border-outline-variant/60 text-sm py-2.5 px-3 focus:ring-2 focus:ring-secondary/20 outline-none font-mono disabled:opacity-50 disabled:bg-surface-container-low"
                />
              </div>
            </div>

            {/* Calculations Box */}
            <div className={`border rounded-xl p-6 transition-all duration-300 ${selectedSubId === ''
                ? 'bg-surface-container border-outline-variant/40'
                : isMismatch
                  ? 'bg-error-container/20 border-error text-error'
                  : 'bg-secondary-container/20 border-secondary-container text-on-secondary-container'
              }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider">Consommation estimée</p>
                  <h4 className="text-4xl font-extrabold mt-1 font-mono">
                    {consumption.toFixed(2)}{' '}
                    <span className="text-lg font-semibold opacity-70">m³</span>
                  </h4>
                </div>
                <div className="text-right">
                  {isMismatch ? (
                    <div className="flex items-center gap-2 text-error bg-error-container/60 px-3 py-1.5 rounded-lg text-xs font-bold animate-pulse">
                      <AlertTriangle className="w-4 h-4 text-error fill-current" />
                      ERREUR D'INDEX
                    </div>
                  ) : selectedSubId ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700 font-sans">
                      Relevé valide
                    </span>
                  ) : null}
                  <p className="text-xs mt-2 opacity-80 font-medium">
                    {selectedSubId === ''
                      ? 'Sélectionnez un abonné pour commencer'
                      : isMismatch
                        ? 'Séquence invalide : le nouvel index est inférieur à l\'ancien index.'
                        : 'Prêt pour le calcul de la facture'}
                  </p>
                </div>
              </div>
            </div>

            {/* Form actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedSubId('');
                  setCurrIndexInput('');
                }}
                className="px-6 py-2.5 text-on-surface-variant hover:text-on-surface font-semibold text-xs transition-colors"
              >
                Effacer
              </button>
              <button
                type="submit"
                disabled={!selectedSubId || currIndexInput === '' || isMismatch}
                className="px-8 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs shadow-md hover:opacity-95 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                Enregistrer le relevé
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Progress Goal */}
          <div className="bg-secondary p-6 rounded-xl text-white shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[160px]">
            <div className="relative z-10 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider opacity-85">Objectif de précision des relevés</h4>
              <div className="text-4xl font-extrabold font-mono">98.2%</div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div className="bg-white h-full" style={{ width: '98.2%' }}></div>
              </div>
              <p className="text-[11px] opacity-75 leading-relaxed font-medium">
                Précision du système basée sur des modèles de consommation vérifiés et des compteurs utilitaires connectés.
              </p>
            </div>
            {/* Soft background icon */}
            <History className="w-32 h-32 absolute -right-6 -bottom-6 opacity-10 rotate-12" />
          </div>

          {/* Verification steps */}
          <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
            <h4 className="font-bold text-sm text-on-surface flex items-center gap-1.5">
              <CheckCircle className="w-4.5 h-4.5 text-secondary" />
              Étapes de vérification
            </h4>
            <ul className="space-y-4 text-xs text-on-surface-variant font-medium">
              <li className="flex gap-3">
                <span className="w-5.5 h-5.5 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-xs font-bold shrink-0">1</span>
                <p className="leading-relaxed">Vérifiez l'intégrité du scellé physique du compteur et signalez immédiatement toute altération.</p>
              </li>
              <li className="flex gap-3">
                <span className="w-5.5 h-5.5 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-xs font-bold shrink-0">2</span>
                <p className="leading-relaxed">Assurez-vous qu'aucun indicateur de flux inversé n'est actif sur les cadrans mécaniques de l'index.</p>
              </li>
              <li className="flex gap-3">
                <span className="w-5.5 h-5.5 rounded-full bg-secondary/15 text-secondary flex items-center justify-center text-xs font-bold shrink-0">3</span>
                <p className="leading-relaxed">Vérifiez les cadrans numériques avec une preuve photo si vous utilisez l'application mobile.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* History table */}
      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-on-surface">Historique des relevés</h3>
            <p className="text-xs text-on-surface-variant font-semibold mt-0.5">
              {selectedSubId ? `Données historiques des relevés pour ${selectedSub?.name}` : 'Liste de tous les anciens relevés'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex border border-outline-variant/65 rounded-lg overflow-hidden bg-white">
              <button className="px-3 py-1.5 bg-surface-container-high text-on-surface text-[10px] font-bold">TOUT</button>
              <button className="px-3 py-1.5 hover:bg-surface text-on-surface-variant text-[10px] font-bold border-l border-outline-variant/65">2026</button>
              <button className="px-3 py-1.5 hover:bg-surface text-on-surface-variant text-[10px] font-bold border-l border-outline-variant/65">2023</button>
            </div>
            <button className="p-2 border border-outline-variant/60 rounded-lg hover:bg-surface-container text-on-surface-variant">
              <HelpCircle className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant text-[11px] font-bold uppercase text-on-surface-variant tracking-wider">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">ID Compteur</th>
                <th className="px-6 py-3.5">Ancien (m³)</th>
                <th className="px-6 py-3.5">Nouvel (m³)</th>
                <th className="px-6 py-3.5 text-right">Consommation</th>
                <th className="px-6 py-3.5 text-center">Statut</th>
                <th className="px-6 py-3.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-xs font-semibold">
              {displayedReadings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-on-surface-variant">
                    Aucun relevé trouvé pour les critères sélectionnés.
                  </td>
                </tr>
              ) : (
                displayedReadings.map((reading) => (
                  <tr key={reading.id} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-on-surface">{reading.date}</td>
                    <td className="px-6 py-4 font-mono text-on-surface-variant">{reading.meterId}</td>
                    <td className="px-6 py-4 font-mono text-on-surface-variant">{reading.prevIndex.toFixed(1)}</td>
                    <td className="px-6 py-4 font-mono text-on-surface">{reading.currIndex.toFixed(1)}</td>
                    <td className="px-6 py-4 text-right font-mono text-secondary font-bold">
                      {reading.consumption.toFixed(1)} m³
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 uppercase">
                        {reading.status === 'Verified' ? 'Vérifié' : reading.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-on-surface-variant hover:text-secondary p-1 rounded">
                        <MoreVertical className="w-4.5 h-4.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Success Toast */}
      <div
        className={`fixed bottom-8 right-8 bg-inverse-surface text-inverse-on-surface px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 transition-all duration-500 z-50 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
          }`}
      >
        <CheckCircle className="w-6 h-6 text-[#86f2e4] fill-current" />
        <div>
          <p className="font-bold text-sm">Relevé enregistré</p>
          <p className="text-xs opacity-75 font-medium mt-0.5">
            La consommation a été calculée et une nouvelle facture a été générée.
          </p>
        </div>
      </div>
    </div>
  );
}
