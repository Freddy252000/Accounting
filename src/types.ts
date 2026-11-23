export type FilingType =
  | 'Self Assessment'
  | 'VAT Return'
  | 'Corporation Tax (CT600)'
  | 'Confirmation Statement'
  | 'PAYE / RTI'
  | 'Annual Accounts';

export type FilingStatus = 'Not Started' | 'In Progress' | 'Awaiting Client' | 'Due for Review' | 'Submitted' | 'Accepted';

export type Priority = 'High' | 'Medium' | 'Low';

export type ClientType = 'Sole Trader' | 'Limited Company' | 'Landlord' | 'Partnership' | 'Individual';

export type ClientStatus = 'Active' | 'Onboarding' | 'Inactive';

export type Plan = 'Starter' | 'Essentials' | 'Business' | 'Enterprise';

export interface Client {
  id: string;
  name: string;
  company?: string;
  type: ClientType;
  email: string;
  phone: string;
  utr: string;
  vatNumber?: string;
  companyNumber?: string;
  plan: Plan;
  status: ClientStatus;
  manager: string; // team member id
  joined: string; // ISO date
  monthlyFee: number;
  city: string;
}

export interface Filing {
  id: string;
  clientId: string;
  type: FilingType;
  period: string;
  status: FilingStatus;
  dueDate: string;
  submittedDate?: string;
  assignee: string; // team member id
  amount?: number; // liability, GBP
}

export interface Deadline {
  id: string;
  clientId: string;
  title: string;
  date: string;
  priority: Priority;
  category: FilingType | 'Payment';
}

export interface DocumentFile {
  id: string;
  clientId: string;
  name: string;
  category: 'Invoice' | 'Receipt' | 'Bank Statement' | 'P60 / P45' | 'Payslip' | 'Contract' | 'Tax Return' | 'Other';
  size: number; // bytes
  uploadedAt: string;
  uploadedBy: string;
  status: 'Pending Review' | 'Reviewed' | 'Rejected';
}

export type InvoiceStatus = 'Paid' | 'Due' | 'Overdue' | 'Draft';

export interface Invoice {
  id: string;
  number: string;
  clientId: string;
  issued: string;
  due: string;
  amount: number;
  status: InvoiceStatus;
  description: string;
}

export interface Message {
  id: string;
  threadId: string;
  from: 'client' | 'staff';
  author: string;
  body: string;
  sentAt: string;
}

export interface Thread {
  id: string;
  clientId: string;
  subject: string;
  unread: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  initials: string;
  color: string;
  capacity: number; // max clients
}

export interface Activity {
  id: string;
  clientId: string;
  text: string;
  by: string;
  at: string;
  kind: 'submit' | 'upload' | 'payment' | 'message' | 'review';
}
