'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Gauge,
  Search,
  Filter,
  PlusCircle,
  Wrench,
  CheckCircle,
  AlertTriangle,
  MoreVertical,
  Activity
} from 'lucide-react';

export default function MetersPage() {
  const { subscribers } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Extract meters from subscribers for mock purposes
  // Normally, meters would have their own database table
  const metersList = subscribers.map((sub, index) => {
    let status = 'Active';
    // Randomize some statuses for demonstration
    if (index % 7 === 0) status = 'Maintenance';
    if (index % 11 === 0) status = 'Defective';

    return {
      id: sub.meterId,
      model: sub.tariff === 'Industrial' ? 'HydraPulse Pro 5000' : 'AquaFlow Basic 100',
      type: sub.tariff === 'Industrial' ? 'Haut Débit' : 'Résidentiel',
      installationDate: '2023-04-12', // Mock date
      lastMaintenance: '2025-11-20', // Mock date
      status: status,
      subscriberName: sub.name,
      address: sub.address,
    };
  });

  const filteredMeters = metersList.filter(m => 
    m.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.subscriberName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeMeters = metersList.filter(m => m.status === 'Active').length;
  const maintenanceMeters = metersList.filter(m => m.status === 'Maintenance').length;
  const defectiveMeters = metersList.filter(m => m.status === 'Defective').length;

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Compteurs d'eau</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Gérez l'inventaire matériel, suivez l'état des compteurs et planifiez la maintenance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 shadow-sm transition-all">
            <PlusCircle className="w-4 h-4" />
            Nouveau compteur
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-surface-container rounded-lg">
              <Gauge className="w-4 h-4 text-on-surface" />
            </div>
            <span className="text-xs font-bold text-on-surface-variant uppercase">Total Parc</span>
          </div>
          <h3 className="text-2xl font-extrabold font-mono">{metersList.length}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-xs font-bold text-green-700 uppercase">En Service</span>
          </div>
          <h3 className="text-2xl font-extrabold font-mono text-green-700">{activeMeters}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Wrench className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-xs font-bold text-amber-700 uppercase">Maintenance</span>
          </div>
          <h3 className="text-2xl font-extrabold font-mono text-amber-700">{maintenanceMeters}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <span className="text-xs font-bold text-red-700 uppercase">Défaut / Panne</span>
          </div>
          <h3 className="text-2xl font-extrabold font-mono text-red-700">{defectiveMeters}</h3>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
          <input
            type="text"
            placeholder="Rechercher par ID compteur, abonné..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-outline-variant/50 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-outline-variant rounded-lg font-semibold text-xs text-on-surface hover:bg-surface-container transition-colors">
          <Filter className="w-4 h-4 text-on-surface-variant" />
          Filtres avancés
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant font-bold text-[11px] uppercase tracking-wider text-on-surface-variant">
                <th className="px-6 py-4">ID Compteur</th>
                <th className="px-6 py-4">Modèle & Type</th>
                <th className="px-6 py-4">Assigné à</th>
                <th className="px-6 py-4">Dernière Maintenance</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-sm">
              {filteredMeters.map((meter, i) => (
                <tr key={i} className="hover:bg-surface-container-low/30 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-secondary flex items-center gap-2">
                    <Activity className="w-4 h-4 text-on-surface-variant/50" />
                    {meter.id}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-on-surface">{meter.model}</p>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">{meter.type}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-on-surface">{meter.subscriberName}</p>
                    <p className="text-[11px] text-on-surface-variant truncate max-w-[200px] mt-0.5">{meter.address}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-on-surface-variant">{meter.lastMaintenance}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      meter.status === 'Active' ? 'bg-green-100 text-green-700' :
                      meter.status === 'Maintenance' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {meter.status === 'Active' ? 'En Service' : meter.status === 'Maintenance' ? 'Maintenance' : 'Panne'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-on-surface-variant hover:text-secondary p-1 rounded hover:bg-surface-container transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
