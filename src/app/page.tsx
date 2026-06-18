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
  TrendingUp,
  Calendar,
  Plus,
  ArrowUpRight,
  Clock,
  ArrowUp
} from 'lucide-react';

export default function Home() {
  const { subscribers, readings, invoices, alerts } = useApp();
  const [activeTab, setActiveTab] = useState<'readings' | 'invoices'>('readings');

  // KPI Calculations
  const totalSubscribers = subscribers.length;
  const activeMeters = subscribers.filter(s => s.status === 'Active').length;
  const invoicesCount = invoices.length;
  
  const totalRevenueVal = invoices
    .filter(i => i.status === 'Paid')
    .reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalRevenue = totalRevenueVal >= 1000
    ? `$${(totalRevenueVal / 1000).toFixed(1)}k`
    : `$${totalRevenueVal.toFixed(2)}`;

  const outstandingVal = invoices
    .filter(i => i.status !== 'Paid')
    .reduce((acc, inv) => acc + inv.totalAmount, 0);
  const outstanding = outstandingVal >= 1000
    ? `$${(outstandingVal / 1000).toFixed(1)}k`
    : `$${outstandingVal.toFixed(2)}`;

  const paidInvoicesCount = invoices.filter(i => i.status === 'Paid').length;
  const paidRate = invoicesCount > 0 ? Math.round((paidInvoicesCount / invoicesCount) * 100) : 0;

  // Recent payments
  const recentPayments = invoices.filter(i => i.status === 'Paid').slice(0, 3);

  // Status breakdown
  const pendingCount = invoices.filter(i => i.status === 'Pending').length;
  const overdueCount = invoices.filter(i => i.status === 'Overdue').length;

  const paidPct = invoicesCount > 0 ? Math.round((paidInvoicesCount / invoicesCount) * 100) : 0;
  const pendingPct = invoicesCount > 0 ? Math.round((pendingCount / invoicesCount) * 100) : 0;
  const overduePct = invoicesCount > 0 ? Math.round((overdueCount / invoicesCount) * 100) : 0;

  // simulated charts
  const monthlyConsumption = [
    { day: 'Mon', value: 15.4 },
    { day: 'Tue', value: 24.8 },
    { day: 'Wed', value: 18.2 },
    { day: 'Thu', value: 32.1 },
    { day: 'Fri', value: 22.5 },
    { day: 'Sat', value: 12.3 },
    { day: 'Sun', value: 19.8 }
  ];

  return (
    <div className="p-8 max-w-[1280px] mx-auto space-y-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-on-surface">System Overview</h2>
          <p className="text-on-surface-variant mt-1 text-sm font-medium">
            Real-time monitoring of water infrastructure and billing performance.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-high text-on-surface px-4 py-2.5 rounded-lg font-semibold text-xs flex items-center gap-2 hover:bg-surface-variant transition-colors border border-outline-variant/30">
            <Calendar className="w-4 h-4 text-on-surface-variant" />
            Last 30 Days
          </button>
          <Link href="/meter-readings" className="bg-secondary text-white px-4 py-2.5 rounded-lg font-semibold text-xs flex items-center gap-2 hover:opacity-95 shadow-sm transition-opacity">
            <Plus className="w-4 h-4" />
            Create Invoice
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Card 1: Subscribers */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <Users className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-secondary font-bold text-xs flex items-center gap-0.5 bg-secondary/10 px-1.5 py-0.5 rounded">
              +2.4% <ArrowUp className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Total Subscribers</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{totalSubscribers}</h3>
          </div>
        </div>

        {/* Card 2: Active Meters */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <Gauge className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-secondary font-bold text-xs flex items-center gap-1 bg-secondary/10 px-1.5 py-0.5 rounded">
              98.2% <CheckCircle className="w-3 h-3 text-secondary fill-current" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Active Meters</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{activeMeters}</h3>
          </div>
        </div>

        {/* Card 3: Invoices */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <FileText className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-on-surface-variant text-xs font-medium">Month to Date</span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Invoices Issued</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{invoicesCount}</h3>
          </div>
        </div>

        {/* Card 4: Total Revenue */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <DollarSign className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-secondary font-bold text-xs flex items-center gap-0.5 bg-secondary/10 px-1.5 py-0.5 rounded">
              +12% <TrendingUp className="w-3 h-3" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Total Revenue</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{totalRevenue}</h3>
          </div>
        </div>

        {/* Card 5: Outstanding */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-error-container/20 text-error rounded-lg">
              <AlertTriangle className="w-5 h-5 text-error" />
            </div>
            <span className="text-error font-bold text-xs bg-error-container/40 px-2 py-0.5 rounded">High Priority</span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Outstanding</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-error">{outstanding}</h3>
          </div>
        </div>

        {/* Card 6: Paid Invoices */}
        <div className="bg-white p-5 rounded-xl border border-outline-variant custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-secondary">
              <CheckCircle className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-on-surface-variant text-xs font-semibold font-mono">{paidRate}% Rate</span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Paid Invoices</p>
            <h3 className="text-2xl font-bold font-mono mt-1 text-on-surface">{paidInvoicesCount}</h3>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-2 bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-base text-on-surface">Monthly Revenue Trend</h4>
              <p className="text-on-surface-variant text-xs font-medium">Revenue growth across residential and commercial sectors</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-on-surface-variant">
                <span className="w-3 h-3 bg-secondary rounded-full"></span> Residential
              </span>
              <span className="flex items-center gap-1.5 text-on-surface-variant">
                <span className="w-3 h-3 bg-[#4fdbc8] rounded-full"></span> Commercial
              </span>
            </div>
          </div>
          
          <div className="h-64 relative flex items-end justify-between px-2 overflow-hidden mt-6">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
              <div className="border-b border-surface-container-high w-full"></div>
              <div className="border-b border-surface-container-high w-full"></div>
              <div className="border-b border-surface-container-high w-full"></div>
              <div className="border-b border-surface-container-high w-full"></div>
              <div className="border-b border-surface-container-high w-full"></div>
            </div>
            
            {/* Simulated Area Chart SVG */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="revenue-grad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#006a61" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#006a61" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Fill */}
              <path d="M 0 180 Q 80 140 160 160 T 320 100 T 480 120 T 640 60 T 800 40 L 800 256 L 0 256 Z" fill="url(#revenue-grad)" />
              {/* Line */}
              <path d="M 0 180 Q 80 140 160 160 T 320 100 T 480 120 T 640 60 T 800 40" fill="none" stroke="#006a61" strokeWidth="3" />
            </svg>
            
            <div className="absolute bottom-0 w-full flex justify-between px-4 text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
            </div>
          </div>
        </div>

        {/* Invoice Status Donut Chart */}
        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow flex flex-col justify-between">
          <h4 className="font-bold text-base text-on-surface">Invoice Status Distribution</h4>
          
          <div className="flex flex-col items-center justify-center my-6">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* SVG Ring Donut */}
              <svg className="w-full h-full -rotate-90">
                <circle cx="50%" cy="50%" fill="none" r="38%" stroke="#e0e3e5" strokeWidth="12" />
                {invoicesCount > 0 && (
                  <>
                    {/* Paid portion */}
                    <circle
                      cx="50%"
                      cy="50%"
                      fill="none"
                      r="38%"
                      stroke="#006a61"
                      strokeWidth="12"
                      strokeDasharray={`${(paidPct / 100) * 240} 240`}
                    />
                    {/* Pending portion */}
                    <circle
                      cx="50%"
                      cy="50%"
                      fill="none"
                      r="38%"
                      stroke="#4fdbc8"
                      strokeWidth="12"
                      strokeDasharray={`${(pendingPct / 100) * 240} 240`}
                      strokeDashoffset={`-${(paidPct / 100) * 240}`}
                    />
                    {/* Overdue portion */}
                    <circle
                      cx="50%"
                      cy="50%"
                      fill="none"
                      r="38%"
                      stroke="#ba1a1a"
                      strokeWidth="12"
                      strokeDasharray={`${(overduePct / 100) * 240} 240`}
                      strokeDashoffset={`-${((paidPct + pendingPct) / 100) * 240}`}
                    />
                  </>
                )}
              </svg>
              <div className="absolute text-center">
                <p className="text-3xl font-extrabold font-mono text-on-surface">{invoicesCount}</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">Total</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 font-medium">
                <div className="w-3 h-3 rounded-full bg-secondary"></div> Paid
              </div>
              <span className="font-bold font-mono">{paidPct}% ({paidInvoicesCount})</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 font-medium">
                <div className="w-3 h-3 rounded-full bg-[#4fdbc8]"></div> Pending
              </div>
              <span className="font-bold font-mono">{pendingPct}% ({pendingCount})</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 font-medium">
                <div className="w-3 h-3 rounded-full bg-error"></div> Overdue
              </div>
              <span className="font-bold font-mono">{overduePct}% ({overdueCount})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Row: Consumption & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Consumption Bar Chart */}
        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-on-surface">Consumption (ML)</h4>
            <span className="text-on-surface-variant text-xs font-semibold">Daily Avg: 24.8</span>
          </div>
          
          <div className="flex items-end justify-between h-48 gap-3 mt-6">
            {monthlyConsumption.map((c) => {
              const heightPercent = Math.round((c.value / 35) * 100);
              return (
                <div key={c.day} className="w-full bg-secondary/10 rounded-t relative group h-full">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="absolute bottom-0 w-full bg-secondary rounded-t group-hover:bg-opacity-80 transition-all duration-200 cursor-pointer"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-[10px] font-bold px-1.5 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {c.value} ML
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
            {monthlyConsumption.map(c => <span key={c.day}>{c.day}</span>)}
          </div>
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
              Latest Meter Readings
            </button>
            <button
              onClick={() => setActiveTab('invoices')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'invoices'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              Latest Invoices
            </button>
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'readings' ? (
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant tracking-wider font-bold border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3.5">Subscriber</th>
                    <th className="px-6 py-3.5">Meter ID</th>
                    <th className="px-6 py-3.5">Reading (m³)</th>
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
            ) : (
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-[11px] uppercase text-on-surface-variant tracking-wider font-bold border-b border-outline-variant">
                  <tr>
                    <th className="px-6 py-3.5">Invoice ID</th>
                    <th className="px-6 py-3.5">Subscriber</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Status</th>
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
                      <td className="px-6 py-4 text-sm font-bold font-mono">${inv.totalAmount.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          inv.status === 'Paid'
                            ? 'bg-green-100 text-green-700'
                            : inv.status === 'Overdue'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          <div className="p-4 border-t border-outline-variant text-center bg-surface-container-lowest">
            {activeTab === 'readings' ? (
              <Link href="/meter-readings" className="text-secondary font-bold text-xs uppercase tracking-wider hover:underline">
                View All Readings
              </Link>
            ) : (
              <Link href="/invoices" className="text-secondary font-bold text-xs uppercase tracking-wider hover:underline">
                View All Invoices
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Latest Payments & System Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* Payments list */}
        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
          <h4 className="font-bold text-base text-on-surface">Latest Payments Received</h4>
          <div className="space-y-3">
            {recentPayments.length === 0 ? (
              <p className="text-xs text-on-surface-variant text-center py-8">No payments received yet.</p>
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
                    <p className="text-sm font-bold text-secondary font-mono">+${payment.totalAmount.toFixed(2)}</p>
                    <p className="text-[10px] text-on-surface-variant flex items-center gap-1 justify-end font-semibold mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      Received
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* System alerts */}
        <div className="bg-white border border-outline-variant rounded-xl p-6 custom-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-on-surface">Infrastructure Alerts</h4>
            <span className="bg-error-container text-error text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              {alerts.length} Warnings
            </span>
          </div>
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center text-xs text-green-700 font-medium">
                All systems operating normally. No leaks or maintenance alerts.
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex gap-3 p-3.5 rounded-lg border ${
                    alert.severity === 'critical'
                      ? 'bg-error-container/20 border-error/15 text-on-surface'
                      : 'bg-surface-container-low border-outline-variant text-on-surface'
                  }`}
                >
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
