export type Role = 'ADMIN' | 'PROJECT_MANAGER' | 'SITE_SUPERVISOR' | 'ACCOUNTANT' | 'CLIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface ActivityLog {
  id: string;
  type: 'call' | 'whatsapp' | 'email' | 'note' | 'system';
  content: string; // Message body or call notes
  timestamp: string;
  duration?: string; // For calls (e.g., "2:30")
  outcome?: 'Connected' | 'Missed' | 'Voicemail' | 'Busy'; // For calls
  direction?: 'inbound' | 'outbound';
}

export interface Lead {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  source: 'Instagram' | 'Referral' | 'Website' | 'Walk-in';
  status: 'New' | 'Site Visit' | 'Proposal Sent' | 'Negotiation' | 'Won' | 'Lost';
  budget: number;
  lastContact: string;
  activities: ActivityLog[]; // New field
  engagementScore: number; // New field (0-100)
}

export interface BOQItem {
  id: string;
  description: string;
  unit: string;
  quantity: number;
  rate: number;
  category: string;
}

export interface BOQ {
  id: string;
  projectId?: string;
  leadId?: string;
  items: BOQItem[];
  totalAmount: number;
  margin: number; // Percentage
  version: number;
  status: 'Draft' | 'Sent' | 'Approved';
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Review';
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low'; // New field
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  status: 'Planning' | 'Execution' | 'Finishing' | 'Handover' | 'Delayed';
  progress: number;
  startDate: string;
  endDate: string;
  team: string[];
  tasks: Task[];
  budget: number;
  spent: number;
  image?: string;
  gallery: string[]; // New field
}

export interface Vendor {
  id: string;
  name: string;
  contactPerson: string; // New
  email: string; // New
  category: string;
  phone: string;
  address: string; // New
  gstin: string; // New
  balance: number;
  rating: number; // New (1-5)
  status: 'Active' | 'Inactive'; // New
}

export interface PurchaseOrderItem {
    id: string;
    description: string;
    quantity: number;
    unit: string;
    rate: number;
    amount: number;
}

export interface PurchaseOrder {
    id: string;
    vendorId: string;
    projectId?: string;
    items: PurchaseOrderItem[];
    totalAmount: number;
    status: 'Draft' | 'Issued' | 'Received' | 'Paid';
    date: string;
    expectedDelivery?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number; // Total physical stock (Warehouse + Sites)
  warehouseQty: number; // New: Stock specifically in warehouse
  unit: string;
  avgRate: number; // New: Average purchase cost
  minStock: number;
  siteAllocation: Record<string, number>; // projectId -> qty
}

export interface StockTransaction {
    id: string;
    itemId: string;
    type: 'Inward' | 'Outward' | 'Transfer' | 'Return';
    quantity: number;
    date: string;
    projectId?: string;
    vendorId?: string;
    notes?: string;
}

export interface Invoice {
  id: string;
  projectId: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
  milestone: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  status: 'Present' | 'Absent' | 'Leave';
  salary: number;
}