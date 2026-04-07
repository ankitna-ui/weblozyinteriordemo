import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Lead, Project, BOQ, Vendor, InventoryItem, Invoice, Employee, User, ActivityLog, Task, PurchaseOrder, StockTransaction } from '../types';

interface DataContextType {
  leads: Lead[];
  projects: Project[];
  boqs: BOQ[];
  vendors: Vendor[];
  purchaseOrders: PurchaseOrder[];
  inventory: InventoryItem[];
  stockTransactions: StockTransaction[];
  invoices: Invoice[];
  employees: Employee[];
  
  // Actions
  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  addLeadActivity: (leadId: string, activity: ActivityLog) => void;
  convertLeadToProject: (leadId: string) => void;
  
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  addTaskToProject: (projectId: string, task: Task) => void;

  updateBOQ: (id: string, boq: BOQ) => void;

  addVendor: (vendor: Vendor) => void;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  addPurchaseOrder: (po: PurchaseOrder) => void;
  updatePurchaseOrder: (id: string, updates: Partial<PurchaseOrder>) => void;
  
  addInventoryItem: (item: InventoryItem) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  addStockTransaction: (txn: StockTransaction) => void;

  // Stats
  getRevenue: () => number[]; // Mock monthly revenue
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- Dummy Data ---

const INITIAL_LEADS: Lead[] = [
  { 
    id: '1', 
    clientName: 'Amit Sharma', 
    phone: '9876543210', 
    email: 'amit@gmail.com', 
    source: 'Instagram', 
    status: 'New', 
    budget: 1500000, 
    lastContact: '2023-10-25',
    engagementScore: 45,
    activities: [
      { id: 'a1', type: 'system', content: 'Lead created via Instagram', timestamp: '2023-10-25 10:00 AM' },
      { id: 'a2', type: 'whatsapp', content: 'Hi, I am interested in your turnkey services.', timestamp: '2023-10-25 10:05 AM', direction: 'inbound' }
    ]
  },
  { 
    id: '2', 
    clientName: 'Sarah Jenkins', 
    phone: '9812345678', 
    email: 'sarah@design.co', 
    source: 'Referral', 
    status: 'Proposal Sent', 
    budget: 3500000, 
    lastContact: '2023-10-24',
    engagementScore: 80,
    activities: [
      { id: 'a3', type: 'call', content: 'Discussed requirement for 3BHK villa.', duration: '12:45', outcome: 'Connected', timestamp: '2023-10-20 02:00 PM', direction: 'outbound' },
      { id: 'a4', type: 'email', content: 'Sent initial quotation v1.pdf', timestamp: '2023-10-24 11:30 AM', direction: 'outbound' }
    ]
  },
  { 
    id: '3', 
    clientName: 'TechHub Office', 
    phone: '9988776655', 
    email: 'admin@techhub.io', 
    source: 'Website', 
    status: 'Negotiation', 
    budget: 8000000, 
    lastContact: '2023-10-20',
    engagementScore: 95,
    activities: []
  },
];

const INITIAL_PROJECTS: Project[] = [
  { 
    id: '101', name: 'Skyline Penthouse', clientName: 'Raj Malhotra', status: 'Execution', progress: 65, startDate: '2023-09-01', endDate: '2023-12-15', budget: 5000000, spent: 3200000, team: ['John', 'Mike'],
    image: 'https://picsum.photos/400/300',
    gallery: [
        'https://picsum.photos/400/300?random=1',
        'https://picsum.photos/400/300?random=2',
        'https://picsum.photos/400/300?random=3'
    ],
    tasks: [
        { id: 't1', title: 'False Ceiling Framing', assignedTo: 'Team A', status: 'Completed', dueDate: '2023-09-20', priority: 'High' },
        { id: 't2', title: 'Electrical Wiring', assignedTo: 'Team B', status: 'In Progress', dueDate: '2023-10-30', priority: 'High' },
        { id: 't3', title: 'Select Kitchen Laminates', assignedTo: 'Rajesh PM', status: 'Pending', dueDate: '2023-11-05', priority: 'Medium' },
        { id: 't4', title: 'Bathroom Plumbing Test', assignedTo: 'Site Sup.', status: 'Review', dueDate: '2023-11-01', priority: 'High' }
    ]
  },
  { 
    id: '102', name: 'Greenwood Villa', clientName: 'Anjali Verma', status: 'Finishing', progress: 90, startDate: '2023-08-10', endDate: '2023-11-01', budget: 2500000, spent: 2100000, team: ['Sarah'],
    image: 'https://picsum.photos/401/300',
    gallery: ['https://picsum.photos/401/300'],
    tasks: [
        { id: 't5', title: 'Final Paint Coat', assignedTo: 'Team Paint', status: 'In Progress', dueDate: '2023-10-28', priority: 'Medium' },
        { id: 't6', title: 'Deep Cleaning', assignedTo: 'Agency', status: 'Pending', dueDate: '2023-10-31', priority: 'Low' }
    ]
  },
  { 
    id: '103', name: 'StartUp Cafe', clientName: 'Rahul Singh', status: 'Planning', progress: 10, startDate: '2023-11-01', endDate: '2024-02-01', budget: 1200000, spent: 50000, team: ['Mike'],
    image: 'https://picsum.photos/402/300',
    gallery: [],
    tasks: [
        { id: 't7', title: 'Layout Approval', assignedTo: 'Architect', status: 'Pending', dueDate: '2023-11-10', priority: 'High' }
    ]
  },
];

const INITIAL_BOQS: BOQ[] = [
    {
        id: 'b1', projectId: '101', items: [
            { id: 'i1', description: 'Plywood 18mm Century', unit: 'sqft', quantity: 500, rate: 120, category: 'Woodwork' },
            { id: 'i2', description: 'Duco Paint', unit: 'ltr', quantity: 50, rate: 450, category: 'Paint' },
        ],
        totalAmount: 82500, margin: 20, version: 1, status: 'Approved'
    }
];

const INITIAL_VENDORS: Vendor[] = [
    { 
      id: 'v1', name: 'Timber World', category: 'Wood', phone: '9999999999', balance: 50000,
      contactPerson: 'Mr. Ashok', email: 'sales@timberworld.com', address: '123, Ind. Area, Delhi', gstin: '07AAAAA0000A1Z5', rating: 4.5, status: 'Active'
    },
    { 
      id: 'v2', name: 'Asian Paints Dealer', category: 'Paint', phone: '8888888888', balance: 0,
      contactPerson: 'Suresh Gupta', email: 'asian@paintsdealer.com', address: '45, Market Road, Mumbai', gstin: '27BBBBB1111B1Z6', rating: 5.0, status: 'Active'
    },
    {
      id: 'v3', name: 'Lite Electricals', category: 'Electrical', phone: '7776665554', balance: 12000,
      contactPerson: 'Mohan Lal', email: 'lite@elec.com', address: 'Shop 10, Electric Lane, Bangalore', gstin: '29CCCCC2222C1Z7', rating: 3.8, status: 'Active'
    }
];

const INITIAL_POS: PurchaseOrder[] = [
  {
    id: 'PO-1001', vendorId: 'v1', projectId: '101', 
    items: [{ id: 'pi1', description: 'Teak Ply 19mm', quantity: 50, unit: 'sheets', rate: 2200, amount: 110000 }],
    totalAmount: 110000, status: 'Issued', date: '2023-10-15', expectedDelivery: '2023-10-20'
  },
  {
    id: 'PO-1002', vendorId: 'v1', projectId: '102',
    items: [{ id: 'pi2', description: 'Adhesive 5kg', quantity: 10, unit: 'buckets', rate: 1500, amount: 15000 }],
    totalAmount: 15000, status: 'Received', date: '2023-10-10', expectedDelivery: '2023-10-12'
  }
];

const INITIAL_INVENTORY: InventoryItem[] = [
    { 
        id: 'inv1', name: 'Cement Bags (Ultratech)', category: 'Civil', 
        quantity: 100, warehouseQty: 50, unit: 'bags', avgRate: 400, minStock: 20, 
        siteAllocation: {'101': 50} 
    },
    { 
        id: 'inv2', name: 'Wiring Bundles (Red)', category: 'Electrical', 
        quantity: 10, warehouseQty: 10, unit: 'bundles', avgRate: 1200, minStock: 5, 
        siteAllocation: {} 
    },
    {
        id: 'inv3', name: 'White Emulsion Paint', category: 'Paint',
        quantity: 45, warehouseQty: 5, unit: 'ltr', avgRate: 350, minStock: 10,
        siteAllocation: {'101': 20, '102': 20}
    }
];

const INITIAL_TRANSACTIONS: StockTransaction[] = [
    { id: 'txn1', itemId: 'inv1', type: 'Inward', quantity: 100, date: '2023-09-01', vendorId: 'v1', notes: 'Initial Stock' },
    { id: 'txn2', itemId: 'inv1', type: 'Transfer', quantity: 50, date: '2023-09-10', projectId: '101', notes: 'Dispatched for slab work' },
    { id: 'txn3', itemId: 'inv3', type: 'Inward', quantity: 50, date: '2023-10-01', vendorId: 'v2', notes: 'Bulk purchase' }
];

const INITIAL_INVOICES: Invoice[] = [
    { id: 'invc1', projectId: '101', amount: 500000, status: 'Paid', date: '2023-09-15', milestone: 'Advance' },
    { id: 'invc2', projectId: '101', amount: 1000000, status: 'Pending', date: '2023-10-25', milestone: 'First Floor Completion' },
    { id: 'invc3', projectId: '102', amount: 200000, status: 'Overdue', date: '2023-10-10', milestone: 'Civil Work' },
];

const INITIAL_EMPLOYEES: Employee[] = [
    { id: 'emp1', name: 'Ramesh Kumar', role: 'Carpenter Head', status: 'Present', salary: 35000 },
    { id: 'emp2', name: 'Suresh Singh', role: 'Electrician', status: 'Absent', salary: 28000 },
];

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [boqs, setBoqs] = useState<BOQ[]>(INITIAL_BOQS);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_POS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [stockTransactions, setStockTransactions] = useState<StockTransaction[]>(INITIAL_TRANSACTIONS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  const addLead = (lead: Lead) => setLeads([...leads, lead]);
  
  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads(leads.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const deleteLead = (id: string) => setLeads(leads.filter(l => l.id !== id));

  const addLeadActivity = (leadId: string, activity: ActivityLog) => {
    setLeads(prev => prev.map(lead => {
        if(lead.id === leadId) {
            return { ...lead, activities: [activity, ...lead.activities] };
        }
        return lead;
    }));
  };

  const convertLeadToProject = (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;
    
    const newProject: Project = {
        id: Math.random().toString(36).substr(2, 9),
        name: `${lead.clientName}'s Project`,
        clientName: lead.clientName,
        status: 'Planning',
        progress: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        budget: lead.budget,
        spent: 0,
        team: [],
        tasks: [],
        gallery: [],
        image: 'https://picsum.photos/403/300'
    };
    setProjects([...projects, newProject]);
    updateLead(leadId, { status: 'Won' });
  };

  const addProject = (project: Project) => setProjects([...projects, project]);
  
  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(projects.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addTaskToProject = (projectId: string, task: Task) => {
      setProjects(prev => prev.map(p => {
          if(p.id === projectId) {
              return { ...p, tasks: [...p.tasks, task] };
          }
          return p;
      }));
  };

  const updateBOQ = (id: string, boq: BOQ) => {
     setBoqs(prev => {
        const idx = prev.findIndex(b => b.id === id);
        if (idx >= 0) {
            const newArr = [...prev];
            newArr[idx] = boq;
            return newArr;
        }
        return [...prev, boq];
     });
  };

  const addVendor = (vendor: Vendor) => setVendors([...vendors, vendor]);
  const updateVendor = (id: string, updates: Partial<Vendor>) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, ...updates } : v));
  };

  const addPurchaseOrder = (po: PurchaseOrder) => setPurchaseOrders([po, ...purchaseOrders]);
  const updatePurchaseOrder = (id: string, updates: Partial<PurchaseOrder>) => {
    setPurchaseOrders(purchaseOrders.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addInventoryItem = (item: InventoryItem) => setInventory([...inventory, item]);
  const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
      setInventory(inventory.map(i => i.id === id ? { ...i, ...updates } : i));
  };
  
  const addStockTransaction = (txn: StockTransaction) => {
      setStockTransactions([txn, ...stockTransactions]);
      // Update inventory levels automatically
      const item = inventory.find(i => i.id === txn.itemId);
      if(item) {
          if(txn.type === 'Inward') {
              updateInventoryItem(item.id, { 
                  quantity: item.quantity + txn.quantity, 
                  warehouseQty: item.warehouseQty + txn.quantity 
              });
          } else if(txn.type === 'Transfer' && txn.projectId) {
              const currentAlloc = item.siteAllocation[txn.projectId] || 0;
              updateInventoryItem(item.id, {
                  warehouseQty: item.warehouseQty - txn.quantity,
                  siteAllocation: { ...item.siteAllocation, [txn.projectId]: currentAlloc + txn.quantity }
              });
          }
      }
  };

  const getRevenue = () => [45000, 52000, 48000, 61000, 55000, 67000, 72000, 80000, 85000, 92000, 95000, 105000];

  return (
    <DataContext.Provider value={{
      leads, projects, boqs, vendors, purchaseOrders, inventory, stockTransactions, invoices, employees,
      addLead, updateLead, deleteLead, convertLeadToProject, addLeadActivity,
      addProject, updateProject, addTaskToProject, updateBOQ, 
      addVendor, updateVendor, addPurchaseOrder, updatePurchaseOrder,
      addInventoryItem, updateInventoryItem, addStockTransaction,
      getRevenue
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};