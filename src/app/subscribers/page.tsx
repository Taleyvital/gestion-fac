'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Users,
  Search,
  Filter,
  UserPlus,
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Gauge,
  CreditCard,
  CheckCircle,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function SubscribersPage() {
  const { subscribers, addSubscriber } = useApp();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'Active' | 'Inactive'>('all');

  // Form States
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formMeterId, setFormMeterId] = useState('');
  const [formTariff, setFormTariff] = useState<'Standard' | 'Industrial'>('Standard');
  const [formPrevIndex, setFormPrevIndex] = useState('0');

  // Search & Filter subscribers
  const filteredSubscribers = subscribers.filter((sub) => {
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.meterId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || sub.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Handle Form Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formAddress || !formMeterId) {
      alert('Please fill out all required fields.');
      return;
    }

    const success = await addSubscriber({
      name: formName,
      phone: formPhone,
      address: formAddress,
      meterId: formMeterId,
      tariff: formTariff,
      prevIndex: parseFloat(formPrevIndex) || 0
    });

    if (success) {
      // Reset Form
      setFormName('');
      setFormPhone('');
      setFormEmail('');
      setFormAddress('');
      setFormMeterId('');
      setFormTariff('Standard');
      setFormPrevIndex('0');
      setIsDrawerOpen(false);
    } else {
      alert('Failed to save subscriber to Supabase database.');
    }
  };

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 relative overflow-x-hidden min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">Subscribers</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Manage customer records, meter assignments, and subscription status.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-outline-variant/30 rounded-lg font-semibold text-xs hover:bg-surface-container transition-colors bg-white text-on-surface">
            <Filter className="w-4 h-4 text-on-surface-variant" />
            Filter
          </button>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 shadow-sm transition-all active:scale-[0.98]"
          >
            <UserPlus className="w-4 h-4" />
            Add Subscriber
          </button>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
          <input
            type="text"
            placeholder="Search by name, address, ID..."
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
            ALL
          </button>
          <button
            onClick={() => setFilterStatus('Active')}
            className={`px-4 py-2 text-xs font-bold border-l border-outline-variant/50 ${
              filterStatus === 'Active' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            ACTIVE
          </button>
          <button
            onClick={() => setFilterStatus('Inactive')}
            className={`px-4 py-2 text-xs font-bold border-l border-outline-variant/50 ${
              filterStatus === 'Inactive' ? 'bg-secondary text-white' : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            INACTIVE
          </button>
        </div>
      </div>

      {/* Subscribers Table Container */}
      <div className="bg-white rounded-xl border border-outline-variant custom-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant font-bold text-xs uppercase tracking-wider text-on-surface-variant">
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Full Name</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Service Address</th>
                <th className="px-6 py-4">Reg. Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {filteredSubscribers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-on-surface-variant">
                    No subscribers found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredSubscribers.map((sub) => (
                  <tr key={sub.id} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-secondary">{sub.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary-container/50 text-on-secondary-container flex items-center justify-center font-bold text-xs">
                          {sub.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div className="font-semibold text-sm text-on-surface">{sub.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant">{sub.phone}</td>
                    <td className="px-6 py-4 text-xs text-on-surface-variant max-w-[240px] truncate" title={sub.address}>
                      {sub.address}
                    </td>
                    <td className="px-6 py-4 text-xs text-on-surface-variant font-mono">{sub.registrationDate}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        sub.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${sub.status === 'Active' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-on-surface-variant hover:text-secondary p-1 rounded hover:bg-surface-container transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Info */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface-container-lowest border-t border-outline-variant/60">
          <p className="text-xs text-on-surface-variant font-medium">
            Showing {filteredSubscribers.length} of {subscribers.length} subscribers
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

      {/* Slide-over Drawer Backdrop */}
      {isDrawerOpen && (
        <div
          onClick={() => setIsDrawerOpen(false)}
          className="fixed inset-0 bg-on-background/45 backdrop-blur-[2px] z-[60] flex justify-end transition-opacity duration-300"
        >
          {/* Drawer Panel */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in"
          >
            {/* Header */}
            <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
              <div>
                <h3 className="text-lg font-bold text-on-surface">New Subscriber</h3>
                <p className="text-xs text-on-surface-variant mt-1">Register a new customer water utility account.</p>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {/* Identity Section */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-secondary border-b border-outline-variant pb-1">Customer Identity</h4>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jean Dupont"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-white border border-outline px-4 py-2 pl-9 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="tel"
                      required
                      placeholder="+33 6 00 00 00 00"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full bg-white border border-outline px-4 py-2 pl-9 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="email"
                      placeholder="customer@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-white border border-outline px-4 py-2 pl-9 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Service Location */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-secondary border-b border-outline-variant pb-1">Service Location</h4>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Service Address *</label>
                  <div className="relative items-start flex">
                    <MapPin className="w-4 h-4 absolute left-3 top-3.5 text-on-surface-variant" />
                    <textarea
                      required
                      placeholder="Street name, house number, area..."
                      value={formAddress}
                      onChange={(e) => setFormAddress(e.target.value)}
                      rows={3}
                      className="w-full bg-white border border-outline px-4 py-2 pl-9 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Initial Setup */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-secondary border-b border-outline-variant pb-1">Meter Setup</h4>
                
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Assign Water Meter *</label>
                  <div className="relative">
                    <Gauge className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <select
                      required
                      value={formMeterId}
                      onChange={(e) => setFormMeterId(e.target.value)}
                      className="w-full bg-white border border-outline px-4 py-2 pl-9 pr-8 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-sm appearance-none"
                    >
                      <option value="">Select a meter ID</option>
                      <option value="MT-9001">MT-9001 (Residential Standard)</option>
                      <option value="MT-9002">MT-9002 (Residential Standard)</option>
                      <option value="MT-9003">MT-9003 (Residential Standard)</option>
                      <option value="MT-5001">MT-5001 (Commercial High-Flow)</option>
                      <option value="MT-5002">MT-5002 (Commercial High-Flow)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Initial Index Reading (m³)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={formPrevIndex}
                    onChange={(e) => setFormPrevIndex(e.target.value)}
                    className="w-full bg-white border border-outline px-4 py-2 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all text-sm font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-on-surface-variant">Tariff Plan</label>
                  <div className="grid grid-cols-2 gap-3 mt-1.5">
                    <label className={`cursor-pointer border p-3 rounded-lg flex items-center gap-2.5 transition-colors ${
                      formTariff === 'Standard'
                        ? 'border-secondary bg-secondary-container/10 text-secondary'
                        : 'border-outline/40 hover:bg-surface-container'
                    }`}>
                      <input
                        type="radio"
                        name="tariff"
                        checked={formTariff === 'Standard'}
                        onChange={() => setFormTariff('Standard')}
                        className="text-secondary focus:ring-secondary"
                      />
                      <span className="text-xs font-bold flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" />
                        Standard
                      </span>
                    </label>
                    <label className={`cursor-pointer border p-3 rounded-lg flex items-center gap-2.5 transition-colors ${
                      formTariff === 'Industrial'
                        ? 'border-secondary bg-secondary-container/10 text-secondary'
                        : 'border-outline/40 hover:bg-surface-container'
                    }`}>
                      <input
                        type="radio"
                        name="tariff"
                        checked={formTariff === 'Industrial'}
                        onChange={() => setFormTariff('Industrial')}
                        className="text-secondary focus:ring-secondary"
                      />
                      <span className="text-xs font-bold flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" />
                        Industrial
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Actions Footer inside drawer */}
              <div className="pt-4 flex gap-3 border-t border-outline-variant/30">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 px-4 py-2.5 border border-outline-variant rounded-lg font-semibold text-xs text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-secondary text-white rounded-lg font-bold text-xs hover:opacity-95 shadow transition-all active:scale-[0.98]"
                >
                  Save Subscriber
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
