export interface Subscriber {
  id: string;
  name: string;
  phone: string;
  address: string;
  registrationDate: string;
  status: 'Active' | 'Inactive';
  meterId: string;
  tariff: 'Standard' | 'Industrial';
  prevIndex: number;
}

export interface MeterReading {
  id: string;
  subscriberId: string;
  subscriberName: string;
  meterId: string;
  date: string;
  prevIndex: number;
  currIndex: number;
  consumption: number;
  status: 'Verified' | 'Pending';
}

export interface InvoiceItem {
  description: string;
  detail: string;
  unit: string;
  pricePerUnit: number | null;
  total: number;
}

export interface Invoice {
  id: string;
  subscriberId: string;
  subscriberName: string;
  customerAddress: string;
  customerId: string;
  issueDate: string;
  dueDate: string;
  prevIndex: number;
  currIndex: number;
  consumption: number;
  subtotal: number;
  vat: number;
  totalAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  items: InvoiceItem[];
}

export interface SystemAlert {
  id: string;
  type: 'leak' | 'maintenance';
  title: string;
  description: string;
  severity: 'critical' | 'normal';
}

export const initialSubscribers: Subscriber[] = [
  {
    id: "AF-2024-001",
    name: "Jonathan Doe",
    phone: "+1 (555) 012-3456",
    address: "124 Bluebell Way, Waterside Estates",
    registrationDate: "2023-10-12",
    status: "Active",
    meterId: "M-10294",
    tariff: "Standard",
    prevIndex: 1458.2
  },
  {
    id: "AF-2024-002",
    name: "Sarah Miller",
    phone: "+1 (555) 098-7654",
    address: "45 Oak Ridge, Hillview",
    registrationDate: "2023-11-05",
    status: "Inactive",
    meterId: "M-22910",
    tariff: "Standard",
    prevIndex: 892.4
  },
  {
    id: "AF-2024-003",
    name: "Robert Kenedy",
    phone: "+1 (555) 234-5678",
    address: "888 Industrial Ave, Tech Park",
    registrationDate: "2024-01-14",
    status: "Active",
    meterId: "M-55122",
    tariff: "Industrial",
    prevIndex: 4301.0
  },
  {
    id: "AF-2024-004",
    name: "Emily Lawson",
    phone: "+1 (555) 876-5432",
    address: "12 Maple Court, Suburbia",
    registrationDate: "2024-02-22",
    status: "Active",
    meterId: "M-9001",
    tariff: "Standard",
    prevIndex: 120.5
  },
  {
    id: "AF-9021-X",
    name: "Jonathan H. Richards",
    phone: "+1 (555) 765-4321",
    address: "742 Evergreen Terrace, Apt 4B, Springfield District",
    registrationDate: "2023-05-18",
    status: "Active",
    meterId: "AQ-2023-M",
    tariff: "Standard",
    prevIndex: 1452.3
  }
];

export const initialReadings: MeterReading[] = [
  {
    id: "MR-2023-901",
    subscriberId: "AF-2024-001",
    subscriberName: "Robert Wilson",
    meterId: "M-10294",
    date: "2023-08-14",
    prevIndex: 1420.5,
    currIndex: 1458.2,
    consumption: 37.7,
    status: "Verified"
  },
  {
    id: "MR-2023-902",
    subscriberId: "AF-2024-001",
    subscriberName: "Sarah Chen",
    meterId: "AQ-1142-M",
    date: "2023-07-12",
    prevIndex: 806.6,
    currIndex: 842.1,
    consumption: 35.5,
    status: "Verified"
  },
  {
    id: "MR-2023-903",
    subscriberId: "AF-2024-003",
    subscriberName: "Arthur Morgan",
    meterId: "AQ-4490-M",
    date: "2023-06-10",
    prevIndex: 2064.6,
    currIndex: 2109.4,
    consumption: 44.8,
    status: "Verified"
  },
  {
    id: "MR-2023-904",
    subscriberId: "AF-2024-004",
    subscriberName: "Lydia Laurent",
    meterId: "AQ-0081-M",
    date: "2023-05-08",
    prevIndex: 520.0,
    currIndex: 563.2,
    consumption: 43.2,
    status: "Verified"
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: "INV-2023-0842",
    subscriberId: "AF-9021-X",
    subscriberName: "Jonathan H. Richards",
    customerAddress: "742 Evergreen Terrace, Apt 4B, Springfield District",
    customerId: "AF-9021-X",
    issueDate: "2023-10-12",
    dueDate: "2023-10-26",
    prevIndex: 1452.3,
    currIndex: 1486.8,
    consumption: 34.5,
    subtotal: 98.46,
    vat: 14.77,
    totalAmount: 113.23,
    status: "Paid",
    items: [
      {
        description: "Water Usage Consumption",
        detail: "Standard Residential Tier (0-50m³)",
        unit: "34.5 m³",
        pricePerUnit: 2.45,
        total: 84.53
      },
      {
        description: "Monthly Fixed Service Charge",
        detail: "Maintenance and Infrastructure Levy",
        unit: "1 Unit",
        pricePerUnit: 12.00,
        total: 12.00
      },
      {
        description: "Environmental Tax",
        detail: "Water Source Conservation Fund (2%)",
        unit: "Flat",
        pricePerUnit: null,
        total: 1.93
      }
    ]
  },
  {
    id: "INV-4521",
    subscriberId: "AF-2024-001",
    subscriberName: "Jonathan Doe",
    customerAddress: "124 Bluebell Way, Waterside Estates",
    customerId: "AF-2024-001",
    issueDate: "2026-06-18",
    dueDate: "2026-07-02",
    prevIndex: 1400.0,
    currIndex: 1458.2,
    consumption: 58.2,
    subtotal: 154.50,
    vat: 23.18,
    totalAmount: 177.68,
    status: "Paid",
    items: [
      {
        description: "Water Usage Consumption",
        detail: "Standard Residential Tier (0-50m³)",
        unit: "58.2 m³",
        pricePerUnit: 2.45,
        total: 142.50
      },
      {
        description: "Monthly Fixed Service Charge",
        detail: "Maintenance and Infrastructure Levy",
        unit: "1 Unit",
        pricePerUnit: 12.00,
        total: 12.00
      }
    ]
  },
  {
    id: "INV-4519",
    subscriberId: "AF-2024-003",
    subscriberName: "Robert Kenedy",
    customerAddress: "888 Industrial Ave, Tech Park",
    customerId: "AF-2024-003",
    issueDate: "2026-06-17",
    dueDate: "2026-07-01",
    prevIndex: 3801.0,
    currIndex: 4301.0,
    consumption: 500.0,
    subtotal: 2852.00,
    vat: 427.80,
    totalAmount: 3279.80,
    status: "Pending",
    items: [
      {
        description: "Water Usage Consumption",
        detail: "Industrial Bulk Tier (50m³+)",
        unit: "500.0 m³",
        pricePerUnit: 5.68,
        total: 2840.00
      },
      {
        description: "Monthly Fixed Service Charge",
        detail: "Maintenance and Infrastructure Levy",
        unit: "1 Unit",
        pricePerUnit: 12.00,
        total: 12.00
      }
    ]
  }
];

export const initialAlerts: SystemAlert[] = [
  {
    id: "AL-001",
    type: "leak",
    title: "Potential Leak Detected",
    description: "Zone 12, Node #4B. Unusually high nighttime consumption flow.",
    severity: "critical"
  },
  {
    id: "AL-002",
    type: "maintenance",
    title: "Meter Maintenance Due",
    description: "24 meters in Sector B reach 5-year cycle next week.",
    severity: "normal"
  }
];
