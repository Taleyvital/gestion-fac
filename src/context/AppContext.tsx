'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import { User } from '@supabase/supabase-js';
import {
  Subscriber,
  MeterReading,
  Invoice,
  SystemAlert
} from '../utils/mockData';

interface AppContextType {
  user: User | null;
  isLoadingAuth: boolean;
  subscribers: Subscriber[];
  readings: MeterReading[];
  invoices: Invoice[];
  alerts: SystemAlert[];
  addSubscriber: (sub: Omit<Subscriber, 'id' | 'registrationDate' | 'status'>) => Promise<boolean>;
  addMeterReading: (reading: {
    subscriberId: string;
    readingDate: string;
    currIndex: number;
  }) => Promise<boolean>;
  payInvoice: (invoiceId: string) => Promise<void>;
  deleteAlert: (alertId: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mappers to translate snake_case DB columns to camelCase TS fields
const mapSubscriber = (db: any): Subscriber => ({
  id: db.id,
  name: db.name,
  phone: db.phone,
  address: db.address,
  registrationDate: db.registration_date,
  status: db.status,
  meterId: db.meter_id,
  tariff: db.tariff,
  prevIndex: Number(db.prev_index)
});

const mapReading = (db: any): MeterReading => ({
  id: db.id,
  subscriberId: db.subscriber_id,
  subscriberName: db.subscriber_name,
  meterId: db.meter_id,
  date: db.date,
  prevIndex: Number(db.prev_index),
  currIndex: Number(db.curr_index),
  consumption: Number(db.consumption),
  status: db.status
});

const mapInvoice = (db: any): Invoice => ({
  id: db.id,
  subscriberId: db.subscriber_id,
  subscriberName: db.subscriber_name,
  customerAddress: db.customer_address,
  customerId: db.customer_id,
  issueDate: db.issue_date,
  dueDate: db.due_date,
  prevIndex: Number(db.prev_index),
  currIndex: Number(db.curr_index),
  consumption: Number(db.consumption),
  subtotal: Number(db.subtotal),
  vat: Number(db.vat),
  totalAmount: Number(db.total_amount),
  status: db.status,
  items: typeof db.items === 'string' ? JSON.parse(db.items) : db.items
});

const mapAlert = (db: any): SystemAlert => ({
  id: db.id,
  type: db.type,
  title: db.title,
  description: db.description,
  severity: db.severity
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [readings, setReadings] = useState<MeterReading[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [alerts, setAlerts] = useState<SystemAlert[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  // Supabase Auth Listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch initial data from Supabase tables on mount
  useEffect(() => {
    async function fetchDatabaseData() {
      try {
        const [
          { data: subsData, error: subsErr },
          { data: readData, error: readErr },
          { data: invsData, error: invsErr },
          { data: altsData, error: altsErr }
        ] = await Promise.all([
          supabase.from('subscribers').select('*').order('id', { ascending: false }),
          supabase.from('readings').select('*').order('date', { ascending: false }),
          supabase.from('invoices').select('*').order('issue_date', { ascending: false }),
          supabase.from('alerts').select('*').order('id', { ascending: true })
        ]);

        if (subsErr) console.error("Error fetching subscribers:", subsErr);
        if (readErr) console.error("Error fetching readings:", readErr);
        if (invsErr) console.error("Error fetching invoices:", invsErr);
        if (altsErr) console.error("Error fetching alerts:", altsErr);

        if (subsData) setSubscribers(subsData.map(mapSubscriber));
        if (readData) setReadings(readData.map(mapReading));
        if (invsData) setInvoices(invsData.map(mapInvoice));
        if (altsData) setAlerts(altsData.map(mapAlert));
      } catch (err) {
        console.error("Supabase connection exception:", err);
      }
    }
    fetchDatabaseData();
  }, []);

  // CRUD Mutations
  const addSubscriber = async (sub: Omit<Subscriber, 'id' | 'registrationDate' | 'status'>): Promise<boolean> => {
    const nextIdNumber = subscribers.length + 1;
    const formattedId = `AF-2024-${String(nextIdNumber).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];

    const dbSub = {
      id: formattedId,
      name: sub.name,
      phone: sub.phone,
      address: sub.address,
      registration_date: today,
      status: 'Active',
      meter_id: sub.meterId,
      tariff: sub.tariff,
      prev_index: sub.prevIndex
    };

    const { error } = await supabase.from('subscribers').insert(dbSub);
    if (error) {
      console.error("Error adding subscriber to Supabase:", error);
      return false;
    }

    setSubscribers((prev) => [
      {
        ...sub,
        id: formattedId,
        registrationDate: today,
        status: 'Active'
      },
      ...prev
    ]);
    return true;
  };

  const addMeterReading = async (reading: {
    subscriberId: string;
    readingDate: string;
    currIndex: number;
  }): Promise<boolean> => {
    const sub = subscribers.find((s) => s.id === reading.subscriberId);
    if (!sub) return false;

    const prevIndex = sub.prevIndex;
    const currIndex = reading.currIndex;
    const consumption = currIndex - prevIndex;

    if (consumption < 0) return false;

    const newReadingId = `MR-2026-${String(readings.length + 1).padStart(3, '0')}`;
    const newInvoiceId = `INV-2026-${String(invoices.length + 1).padStart(4, '0')}`;

    // Compute pricing details
    const ratePerM3 = sub.tariff === 'Industrial' ? 5.68 : 2.45;
    const usageCost = Number((consumption * ratePerM3).toFixed(2));
    const fixedCharge = 12.0;
    const environmentalTax = Number((usageCost * 0.02).toFixed(2));

    const subtotal = Number((usageCost + fixedCharge + environmentalTax).toFixed(2));
    const vat = Number((subtotal * 0.15).toFixed(2));
    const totalAmount = Number((subtotal + vat).toFixed(2));

    const invoiceItems = [
      {
        description: 'Water Usage Consumption',
        detail: `${sub.tariff === 'Industrial' ? 'Industrial Bulk' : 'Standard Residential'} (${ratePerM3.toFixed(2)}/m³)`,
        unit: `${consumption.toFixed(1)} m³`,
        pricePerUnit: ratePerM3,
        total: usageCost
      },
      {
        description: 'Monthly Fixed Service Charge',
        detail: 'Maintenance and Infrastructure Levy',
        unit: '1 Unit',
        pricePerUnit: fixedCharge,
        total: fixedCharge
      },
      {
        description: 'Environmental Tax',
        detail: 'Water Source Conservation Fund (2%)',
        unit: 'Flat',
        pricePerUnit: null,
        total: environmentalTax
      }
    ];

    const invoiceDueDate = new Date(new Date(reading.readingDate).getTime() + 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0];

    const dbReading = {
      id: newReadingId,
      subscriber_id: sub.id,
      subscriber_name: sub.name,
      meter_id: sub.meterId,
      date: reading.readingDate,
      prev_index: prevIndex,
      curr_index: currIndex,
      consumption,
      status: 'Verified'
    };

    const dbInvoice = {
      id: newInvoiceId,
      subscriber_id: sub.id,
      subscriber_name: sub.name,
      customer_address: sub.address,
      customer_id: sub.id,
      issue_date: reading.readingDate,
      due_date: invoiceDueDate,
      prev_index: prevIndex,
      curr_index: currIndex,
      consumption,
      subtotal,
      vat,
      total_amount: totalAmount,
      status: 'Pending',
      items: invoiceItems
    };

    // Execute remote database inserts and updates
    const [readRes, invRes, subRes] = await Promise.all([
      supabase.from('readings').insert(dbReading),
      supabase.from('invoices').insert(dbInvoice),
      supabase.from('subscribers').update({ prev_index: currIndex }).eq('id', sub.id)
    ]);

    if (readRes.error || invRes.error || subRes.error) {
      console.error("Error committing reading/invoice to Supabase:", readRes.error, invRes.error, subRes.error);
      return false;
    }

    // Refresh client UI states
    setReadings((prev) => [
      {
        id: newReadingId,
        subscriberId: sub.id,
        subscriberName: sub.name,
        meterId: sub.meterId,
        date: reading.readingDate,
        prevIndex,
        currIndex,
        consumption,
        status: 'Verified'
      },
      ...prev
    ]);

    setInvoices((prev) => [
      {
        id: newInvoiceId,
        subscriberId: sub.id,
        subscriberName: sub.name,
        customerAddress: sub.address,
        customerId: sub.id,
        issueDate: reading.readingDate,
        dueDate: invoiceDueDate,
        prevIndex,
        currIndex,
        consumption,
        subtotal,
        vat,
        totalAmount,
        status: 'Pending',
        items: invoiceItems
      },
      ...prev
    ]);

    setSubscribers((prev) =>
      prev.map((s) => (s.id === sub.id ? { ...s, prevIndex: currIndex } : s))
    );

    return true;
  };

  const payInvoice = async (invoiceId: string) => {
    const { error } = await supabase
      .from('invoices')
      .update({ status: 'Paid' })
      .eq('id', invoiceId);

    if (error) {
      console.error("Error paying invoice in Supabase:", error);
      return;
    }

    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'Paid' as const } : inv))
    );
  };

  const deleteAlert = async (alertId: string) => {
    const { error } = await supabase
      .from('alerts')
      .delete()
      .eq('id', alertId);

    if (error) {
      console.error("Error dismissing alert in Supabase:", error);
      return;
    }

    setAlerts((prev) => prev.filter((al) => al.id !== alertId));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoadingAuth,
        subscribers,
        readings,
        invoices,
        alerts,
        addSubscriber,
        addMeterReading,
        payInvoice,
        deleteAlert,
        signOut
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
