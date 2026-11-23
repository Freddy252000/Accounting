import type {
  Activity,
  Client,
  Deadline,
  DocumentFile,
  Filing,
  FilingStatus,
  FilingType,
  Invoice,
  Message,
  TeamMember,
  Thread,
} from '../types';

/** All mock data is anchored to this date so "days remaining" etc. stay consistent. */
export const TODAY = '2026-11-23';

/** The client account used for the demo client portal. */
export const CURRENT_CLIENT_ID = 'c1';

export const team: TeamMember[] = [
  { id: 't1', name: 'Olivia Bennett', role: 'Managing Partner, FCA', email: 'olivia@clearledger.example', initials: 'OB', color: '#1d4ed8', capacity: 12 },
  { id: 't2', name: 'Raj Patel', role: 'Senior Tax Manager, CTA', email: 'raj@clearledger.example', initials: 'RP', color: '#16a34a', capacity: 18 },
  { id: 't3', name: 'Hannah Clarke', role: 'VAT & Bookkeeping Lead', email: 'hannah@clearledger.example', initials: 'HC', color: '#d97706', capacity: 20 },
  { id: 't4', name: 'Tom Okafor', role: 'Payroll Specialist', email: 'tom@clearledger.example', initials: 'TO', color: '#9333ea', capacity: 15 },
  { id: 't5', name: 'Emily Shaw', role: 'Trainee Accountant (ACCA)', email: 'emily@clearledger.example', initials: 'ES', color: '#db2777', capacity: 10 },
];

export const clients: Client[] = [
  { id: 'c1', name: 'James Whitmore', company: 'Whitmore Digital Ltd', type: 'Limited Company', email: 'james@whitmoredigital.example', phone: '07700 900123', utr: '12345 67890', vatNumber: 'GB 123 4567 89', companyNumber: '09876543', plan: 'Business', status: 'Active', manager: 't2', joined: '2022-03-14', monthlyFee: 185, city: 'London' },
  { id: 'c2', name: 'Sarah Thompson', type: 'Sole Trader', email: 'sarah.t@example.com', phone: '07700 900456', utr: '23456 78901', plan: 'Essentials', status: 'Active', manager: 't3', joined: '2023-01-09', monthlyFee: 45, city: 'London' },
  { id: 'c3', name: 'Priya Mehta', company: 'Bloom Marketing Ltd', type: 'Limited Company', email: 'priya@bloommarketing.example', phone: '07700 900789', utr: '34567 89012', vatNumber: 'GB 234 5678 90', companyNumber: '11223344', plan: 'Business', status: 'Active', manager: 't1', joined: '2021-07-22', monthlyFee: 210, city: 'Bristol' },
  { id: 'c4', name: 'David Hughes', type: 'Landlord', email: 'd.hughes@example.com', phone: '07700 900321', utr: '45678 90123', plan: 'Essentials', status: 'Active', manager: 't5', joined: '2024-02-01', monthlyFee: 55, city: 'Cardiff' },
  { id: 'c5', name: 'Aisha Khan', company: 'Khan & Co Architects LLP', type: 'Partnership', email: 'aisha@khanco.example', phone: '07700 900654', utr: '56789 01234', vatNumber: 'GB 345 6789 01', plan: 'Enterprise', status: 'Active', manager: 't1', joined: '2020-11-03', monthlyFee: 420, city: 'Manchester' },
  { id: 'c6', name: 'Liam O’Connor', company: 'Northern Brew Co Ltd', type: 'Limited Company', email: 'liam@northernbrew.example', phone: '07700 900987', utr: '67890 12345', vatNumber: 'GB 456 7890 12', companyNumber: '12345678', plan: 'Business', status: 'Active', manager: 't3', joined: '2023-05-17', monthlyFee: 195, city: 'Leeds' },
  { id: 'c7', name: 'Grace Adeyemi', type: 'Sole Trader', email: 'grace.a@example.com', phone: '07700 900111', utr: '78901 23456', plan: 'Starter', status: 'Onboarding', manager: 't5', joined: '2026-11-02', monthlyFee: 25, city: 'Birmingham' },
  { id: 'c8', name: 'Michael Reid', company: 'Reid Logistics Ltd', type: 'Limited Company', email: 'm.reid@reidlogistics.example', phone: '07700 900222', utr: '89012 34567', vatNumber: 'GB 567 8901 23', companyNumber: '10293847', plan: 'Enterprise', status: 'Active', manager: 't2', joined: '2019-09-12', monthlyFee: 480, city: 'Glasgow' },
  { id: 'c9', name: 'Chloe Martin', type: 'Individual', email: 'chloe.m@example.com', phone: '07700 900333', utr: '90123 45678', plan: 'Starter', status: 'Active', manager: 't5', joined: '2025-01-20', monthlyFee: 25, city: 'Brighton' },
  { id: 'c10', name: 'Ben Carter', company: 'Carter Joinery Ltd', type: 'Limited Company', email: 'ben@carterjoinery.example', phone: '07700 900444', utr: '01234 56789', vatNumber: 'GB 678 9012 34', companyNumber: '13579246', plan: 'Essentials', status: 'Active', manager: 't4', joined: '2024-06-30', monthlyFee: 120, city: 'Nottingham' },
  { id: 'c11', name: 'Sophie Walsh', type: 'Landlord', email: 'sophie.w@example.com', phone: '07700 900555', utr: '11223 34455', plan: 'Essentials', status: 'Inactive', manager: 't3', joined: '2022-10-11', monthlyFee: 0, city: 'Oxford' },
  { id: 'c12', name: 'Ethan Brooks', company: 'Brooks Fitness Studio Ltd', type: 'Limited Company', email: 'ethan@brooksfitness.example', phone: '07700 900666', utr: '22334 45566', vatNumber: 'GB 789 0123 45', companyNumber: '14682579', plan: 'Business', status: 'Active', manager: 't4', joined: '2025-08-04', monthlyFee: 175, city: 'Edinburgh' },
];

let fid = 0;
const f = (
  clientId: string,
  type: FilingType,
  period: string,
  status: FilingStatus,
  dueDate: string,
  assignee: string,
  extra: Partial<Filing> = {},
): Filing => ({ id: `f${++fid}`, clientId, type, period, status, dueDate, assignee, ...extra });

export const filings: Filing[] = [
  // Current portal client – James Whitmore / Whitmore Digital Ltd
  f('c1', 'VAT Return', 'Aug – Oct 2026', 'Due for Review', '2026-12-07', 't3', { amount: 2477.25 }),
  f('c1', 'VAT Return', 'May – Jul 2026', 'Accepted', '2026-09-07', 't3', { submittedDate: '2026-09-02', amount: 3104.6 }),
  f('c1', 'Corporation Tax (CT600)', 'Year ended 31 Mar 2026', 'In Progress', '2027-03-31', 't2', { amount: 18450 }),
  f('c1', 'Confirmation Statement', 'Review period to 14 Dec 2026', 'Awaiting Client', '2026-12-28', 't5'),
  f('c1', 'Self Assessment', '2025/26', 'In Progress', '2027-01-31', 't2'),
  f('c1', 'PAYE / RTI', 'Month 7 (Oct 2026)', 'Submitted', '2026-11-22', 't4', { submittedDate: '2026-11-18', amount: 3820.4 }),
  f('c1', 'Annual Accounts', 'Year ended 31 Mar 2026', 'In Progress', '2026-12-31', 't2'),

  f('c2', 'Self Assessment', '2025/26', 'Awaiting Client', '2027-01-31', 't3'),
  f('c3', 'VAT Return', 'Jul – Sep 2026', 'Accepted', '2026-11-07', 't1', { submittedDate: '2026-11-03', amount: 6210 }),
  f('c3', 'Corporation Tax (CT600)', 'Year ended 30 Jun 2026', 'Not Started', '2027-06-30', 't1'),
  f('c3', 'Annual Accounts', 'Year ended 30 Jun 2026', 'In Progress', '2027-03-31', 't1'),
  f('c4', 'Self Assessment', '2025/26', 'In Progress', '2027-01-31', 't5'),
  f('c5', 'VAT Return', 'Aug – Oct 2026', 'In Progress', '2026-12-07', 't3', { amount: 11980 }),
  f('c5', 'Self Assessment', '2025/26 (Partnership SA800)', 'Due for Review', '2027-01-31', 't1'),
  f('c6', 'VAT Return', 'Aug – Oct 2026', 'Awaiting Client', '2026-12-07', 't3'),
  f('c6', 'PAYE / RTI', 'Month 8 (Nov 2026)', 'Not Started', '2026-12-22', 't4'),
  f('c6', 'Confirmation Statement', 'Review period to 16 Nov 2026', 'Submitted', '2026-11-30', 't5', { submittedDate: '2026-11-19' }),
  f('c7', 'Self Assessment', '2025/26', 'Not Started', '2027-01-31', 't5'),
  f('c8', 'VAT Return', 'Jul – Sep 2026', 'Accepted', '2026-11-07', 't3', { submittedDate: '2026-10-29', amount: 24890 }),
  f('c8', 'Corporation Tax (CT600)', 'Year ended 31 Dec 2025', 'Accepted', '2026-12-31', 't2', { submittedDate: '2026-09-15', amount: 64200 }),
  f('c8', 'PAYE / RTI', 'Month 8 (Nov 2026)', 'In Progress', '2026-12-22', 't4', { amount: 21870 }),
  f('c9', 'Self Assessment', '2025/26', 'Submitted', '2027-01-31', 't5', { submittedDate: '2026-11-10', amount: 1240 }),
  f('c10', 'VAT Return', 'Aug – Oct 2026', 'Due for Review', '2026-12-07', 't3', { amount: 3350 }),
  f('c10', 'Annual Accounts', 'Year ended 31 Mar 2026', 'Awaiting Client', '2026-12-31', 't4'),
  f('c12', 'Corporation Tax (CT600)', 'Year ended 31 Jul 2026', 'Not Started', '2027-07-31', 't4'),
  f('c12', 'PAYE / RTI', 'Month 8 (Nov 2026)', 'In Progress', '2026-12-22', 't4', { amount: 4210 }),
];

export const deadlines: Deadline[] = [
  { id: 'd1', clientId: 'c1', title: 'VAT Return – Aug to Oct 2026', date: '2026-12-07', priority: 'High', category: 'VAT Return' },
  { id: 'd2', clientId: 'c1', title: 'PAYE / NI payment – Month 8', date: '2026-12-22', priority: 'Medium', category: 'Payment' },
  { id: 'd3', clientId: 'c1', title: 'Confirmation Statement filing', date: '2026-12-28', priority: 'Medium', category: 'Confirmation Statement' },
  { id: 'd4', clientId: 'c1', title: 'Annual Accounts to Companies House', date: '2026-12-31', priority: 'High', category: 'Annual Accounts' },
  { id: 'd5', clientId: 'c1', title: 'Corporation Tax payment – YE 31 Mar 2026', date: '2027-01-01', priority: 'High', category: 'Payment' },
  { id: 'd6', clientId: 'c1', title: 'Self Assessment 2025/26 & balancing payment', date: '2027-01-31', priority: 'Low', category: 'Self Assessment' },
  { id: 'd7', clientId: 'c1', title: 'CT600 filing – YE 31 Mar 2026', date: '2027-03-31', priority: 'Low', category: 'Corporation Tax (CT600)' },
  { id: 'd8', clientId: 'c5', title: 'VAT Return – Aug to Oct 2026', date: '2026-12-07', priority: 'High', category: 'VAT Return' },
  { id: 'd9', clientId: 'c6', title: 'VAT Return – Aug to Oct 2026', date: '2026-12-07', priority: 'High', category: 'VAT Return' },
  { id: 'd10', clientId: 'c10', title: 'VAT Return – Aug to Oct 2026', date: '2026-12-07', priority: 'High', category: 'VAT Return' },
  { id: 'd11', clientId: 'c8', title: 'PAYE / NI payment – Month 8', date: '2026-12-22', priority: 'Medium', category: 'Payment' },
  { id: 'd12', clientId: 'c10', title: 'Annual Accounts to Companies House', date: '2026-12-31', priority: 'High', category: 'Annual Accounts' },
  { id: 'd13', clientId: 'c2', title: 'Self Assessment 2025/26', date: '2027-01-31', priority: 'Medium', category: 'Self Assessment' },
  { id: 'd14', clientId: 'c4', title: 'Self Assessment 2025/26', date: '2027-01-31', priority: 'Medium', category: 'Self Assessment' },
  { id: 'd15', clientId: 'c7', title: 'Self Assessment 2025/26', date: '2027-01-31', priority: 'High', category: 'Self Assessment' },
];

export const documents: DocumentFile[] = [
  { id: 'doc1', clientId: 'c1', name: 'Invoice_INV-1044.pdf', category: 'Invoice', size: 248_000, uploadedAt: '2026-11-21T14:37:00', uploadedBy: 'James Whitmore', status: 'Pending Review' },
  { id: 'doc2', clientId: 'c1', name: 'Barclays_Business_Oct2026.pdf', category: 'Bank Statement', size: 1_420_000, uploadedAt: '2026-11-05T09:12:00', uploadedBy: 'James Whitmore', status: 'Reviewed' },
  { id: 'doc3', clientId: 'c1', name: 'Office_Lease_2026.pdf', category: 'Contract', size: 3_100_000, uploadedAt: '2026-10-18T16:02:00', uploadedBy: 'James Whitmore', status: 'Reviewed' },
  { id: 'doc4', clientId: 'c1', name: 'Receipts_Q3_bundle.zip', category: 'Receipt', size: 8_640_000, uploadedAt: '2026-10-02T11:45:00', uploadedBy: 'James Whitmore', status: 'Reviewed' },
  { id: 'doc5', clientId: 'c1', name: 'VAT_Return_May-Jul_2026.pdf', category: 'Tax Return', size: 412_000, uploadedAt: '2026-09-02T10:24:00', uploadedBy: 'ClearLedger UK', status: 'Reviewed' },
  { id: 'doc6', clientId: 'c1', name: 'P60_2025-26.pdf', category: 'P60 / P45', size: 96_000, uploadedAt: '2026-06-01T08:30:00', uploadedBy: 'ClearLedger UK', status: 'Reviewed' },
  { id: 'doc7', clientId: 'c2', name: 'Sales_ledger_2025-26.xlsx', category: 'Other', size: 520_000, uploadedAt: '2026-11-20T19:15:00', uploadedBy: 'Sarah Thompson', status: 'Pending Review' },
  { id: 'doc8', clientId: 'c6', name: 'Purchase_invoices_Oct.pdf', category: 'Invoice', size: 2_250_000, uploadedAt: '2026-11-22T13:01:00', uploadedBy: 'Liam O’Connor', status: 'Pending Review' },
  { id: 'doc9', clientId: 'c4', name: 'Rental_statement_2025-26.pdf', category: 'Other', size: 330_000, uploadedAt: '2026-11-17T10:40:00', uploadedBy: 'David Hughes', status: 'Reviewed' },
  { id: 'doc10', clientId: 'c10', name: 'Bank_statements_FY26.pdf', category: 'Bank Statement', size: 4_800_000, uploadedAt: '2026-11-12T15:22:00', uploadedBy: 'Ben Carter', status: 'Rejected' },
  { id: 'doc11', clientId: 'c7', name: 'Passport_ID.jpg', category: 'Other', size: 1_100_000, uploadedAt: '2026-11-03T09:05:00', uploadedBy: 'Grace Adeyemi', status: 'Reviewed' },
  { id: 'doc12', clientId: 'c12', name: 'Payroll_Nov_2026.csv', category: 'Payslip', size: 64_000, uploadedAt: '2026-11-22T17:48:00', uploadedBy: 'Ethan Brooks', status: 'Pending Review' },
];

let inv = 1000;
const i = (clientId: string, issued: string, due: string, amount: number, status: Invoice['status'], description: string): Invoice => {
  inv += 1;
  return { id: `i${inv}`, number: `CL-${inv}`, clientId, issued, due, amount, status, description };
};

export const invoices: Invoice[] = [
  i('c1', '2026-08-01', '2026-08-15', 185, 'Paid', 'Business plan – August 2026'),
  i('c1', '2026-09-01', '2026-09-15', 185, 'Paid', 'Business plan – September 2026'),
  i('c1', '2026-10-01', '2026-10-15', 185, 'Paid', 'Business plan – October 2026'),
  i('c1', '2026-11-01', '2026-11-15', 185, 'Paid', 'Business plan – November 2026'),
  i('c3', '2026-11-01', '2026-11-15', 210, 'Paid', 'Business plan – November 2026'),
  i('c5', '2026-11-01', '2026-11-15', 420, 'Paid', 'Enterprise plan – November 2026'),
  i('c5', '2026-10-20', '2026-11-03', 950, 'Overdue', 'Partnership restructuring advisory'),
  i('c6', '2026-11-01', '2026-11-15', 195, 'Overdue', 'Business plan – November 2026'),
  i('c8', '2026-11-01', '2026-11-15', 480, 'Paid', 'Enterprise plan – November 2026'),
  i('c8', '2026-11-18', '2026-12-02', 1350, 'Due', 'R&D tax credit claim'),
  i('c2', '2026-11-01', '2026-11-15', 45, 'Paid', 'Essentials plan – November 2026'),
  i('c4', '2026-11-01', '2026-11-15', 55, 'Paid', 'Essentials plan – November 2026'),
  i('c9', '2026-11-10', '2026-11-24', 25, 'Due', 'Starter plan – November 2026'),
  i('c10', '2026-11-01', '2026-11-15', 120, 'Paid', 'Essentials plan – November 2026'),
  i('c12', '2026-11-01', '2026-11-15', 175, 'Due', 'Business plan – November 2026'),
  i('c7', '2026-11-25', '2026-12-09', 25, 'Draft', 'Starter plan – first month'),
];

export const threads: Thread[] = [
  { id: 'th1', clientId: 'c1', subject: 'VAT return Aug–Oct ready for your approval', unread: true },
  { id: 'th2', clientId: 'c1', subject: 'Director’s loan account query', unread: false },
  { id: 'th3', clientId: 'c6', subject: 'Missing purchase invoices for October', unread: true },
  { id: 'th4', clientId: 'c2', subject: 'Home office expenses', unread: true },
];

export const messages: Message[] = [
  { id: 'm1', threadId: 'th1', from: 'staff', author: 'Hannah Clarke', body: 'Hi James, your VAT return for Aug–Oct 2026 is drafted. Net VAT payable is £2,477.25. Please review the summary in your portal and approve before 4 December so we can submit ahead of the 7 December deadline.', sentAt: '2026-11-21T10:15:00' },
  { id: 'm2', threadId: 'th1', from: 'client', author: 'James Whitmore', body: 'Thanks Hannah – I uploaded invoice INV-1044 this afternoon, can you check it’s included?', sentAt: '2026-11-21T14:40:00' },
  { id: 'm3', threadId: 'th1', from: 'staff', author: 'Hannah Clarke', body: 'Got it – it’s already in Box 6. All good to approve when you’re ready.', sentAt: '2026-11-22T09:02:00' },
  { id: 'm4', threadId: 'th2', from: 'client', author: 'James Whitmore', body: 'Can we talk about clearing the director’s loan before year end?', sentAt: '2026-11-10T16:20:00' },
  { id: 'm5', threadId: 'th2', from: 'staff', author: 'Raj Patel', body: 'Of course. Repaying within 9 months of year end avoids the s455 charge. I’ve booked a call for Thursday 2pm.', sentAt: '2026-11-11T09:30:00' },
  { id: 'm6', threadId: 'th3', from: 'staff', author: 'Hannah Clarke', body: 'Hi Liam, we’re missing 6 purchase invoices from October. Could you upload them?', sentAt: '2026-11-19T11:00:00' },
  { id: 'm7', threadId: 'th3', from: 'client', author: 'Liam O’Connor', body: 'Uploaded a PDF bundle just now.', sentAt: '2026-11-22T13:02:00' },
  { id: 'm8', threadId: 'th4', from: 'client', author: 'Sarah Thompson', body: 'Can I claim part of my broadband as a home office expense?', sentAt: '2026-11-22T20:11:00' },
];

export const activity: Activity[] = [
  { id: 'a1', clientId: 'c12', text: 'Uploaded Payroll_Nov_2026.csv', by: 'Ethan Brooks', at: '2026-11-22T17:48:00', kind: 'upload' },
  { id: 'a2', clientId: 'c6', text: 'Uploaded Purchase_invoices_Oct.pdf', by: 'Liam O’Connor', at: '2026-11-22T13:01:00', kind: 'upload' },
  { id: 'a3', clientId: 'c1', text: 'Uploaded Invoice_INV-1044.pdf', by: 'James Whitmore', at: '2026-11-21T14:37:00', kind: 'upload' },
  { id: 'a4', clientId: 'c1', text: 'VAT return Aug–Oct 2026 drafted', by: 'Hannah Clarke', at: '2026-11-21T10:15:00', kind: 'review' },
  { id: 'a5', clientId: 'c6', text: 'Confirmation statement filed at Companies House', by: 'Emily Shaw', at: '2026-11-19T15:30:00', kind: 'submit' },
  { id: 'a6', clientId: 'c1', text: 'PAYE Month 7 FPS submitted', by: 'Tom Okafor', at: '2026-11-18T09:15:00', kind: 'submit' },
  { id: 'a7', clientId: 'c8', text: 'Paid invoice CL-1009', by: 'Michael Reid', at: '2026-11-14T12:00:00', kind: 'payment' },
  { id: 'a8', clientId: 'c9', text: 'Self Assessment 2025/26 submitted to HMRC', by: 'Emily Shaw', at: '2026-11-10T11:20:00', kind: 'submit' },
];

/** Monthly firm revenue (GBP) – last 12 months. */
export const revenueByMonth = [
  { month: 'Dec', revenue: 21400, expenses: 14100 },
  { month: 'Jan', revenue: 34800, expenses: 16900 },
  { month: 'Feb', revenue: 22900, expenses: 14600 },
  { month: 'Mar', revenue: 24100, expenses: 14800 },
  { month: 'Apr', revenue: 25600, expenses: 15200 },
  { month: 'May', revenue: 23800, expenses: 15000 },
  { month: 'Jun', revenue: 24700, expenses: 15300 },
  { month: 'Jul', revenue: 26200, expenses: 15900 },
  { month: 'Aug', revenue: 24900, expenses: 15100 },
  { month: 'Sep', revenue: 27300, expenses: 16200 },
  { month: 'Oct', revenue: 28900, expenses: 16400 },
  { month: 'Nov', revenue: 30150, expenses: 16800 },
];

/** VAT return draft shown in the client portal (9-box summary). */
export const vatDraft = {
  filingId: 'f1',
  period: 'Quarter ended 31 Oct 2026',
  boxes: [
    { box: 1, label: 'VAT due on sales and other outputs', value: 4320.0 },
    { box: 2, label: 'VAT due on acquisitions from other EC Member States (NI only)', value: 0 },
    { box: 3, label: 'Total VAT due (Box 1 + Box 2)', value: 4320.0 },
    { box: 4, label: 'VAT reclaimed on purchases and other inputs', value: 1842.75 },
    { box: 5, label: 'Net VAT to pay HMRC', value: 2477.25 },
    { box: 6, label: 'Total value of sales, excluding VAT', value: 21600 },
    { box: 7, label: 'Total value of purchases, excluding VAT', value: 9214 },
    { box: 8, label: 'Total value of goods supplied to EU (NI only)', value: 0 },
    { box: 9, label: 'Total value of acquisitions from EU (NI only)', value: 0 },
  ],
};

/** Self Assessment progress for the portal client. */
export const selfAssessment = {
  taxYear: '2025/26',
  steps: [
    { title: 'Personal details', status: 'done' as const },
    { title: 'Income', status: 'done' as const },
    { title: 'Deductions & reliefs', status: 'current' as const },
    { title: 'Review & submit', status: 'todo' as const },
  ],
  income: [
    { source: 'Director’s salary (PAYE)', amount: 12570 },
    { source: 'Dividends – Whitmore Digital Ltd', amount: 48000 },
    { source: 'Savings interest', amount: 640 },
  ],
  deductions: [
    { item: 'Pension contributions (relief at source)', amount: 6000, done: true },
    { item: 'Gift Aid donations', amount: 400, done: true },
    { item: 'Professional subscriptions', amount: 0, done: false },
  ],
};

export const testimonials = [
  { name: 'Sarah T.', role: 'Freelance Designer, London', quote: 'ClearLedger made my Self Assessment painless. The step-by-step portal and quick replies gave me real confidence.' },
  { name: 'Liam O.', role: 'Founder, Northern Brew Co', quote: 'Our VAT, payroll and year-end are all in one place now. We always know what’s due and when.' },
  { name: 'Priya M.', role: 'Director, Bloom Marketing', quote: 'Clear, proactive and genuinely helpful advice. They saved us far more than their fee in the first year.' },
];

export const pricingPlans = [
  { name: 'Starter' as const, price: 25, blurb: 'For individuals with simple tax affairs.', features: ['Self Assessment return', 'Secure document upload', 'Email support', 'HMRC deadline reminders'] },
  { name: 'Essentials' as const, price: 45, blurb: 'For sole traders and landlords.', features: ['Everything in Starter', 'Quarterly bookkeeping review', 'Expense optimisation', 'Making Tax Digital ready', 'Phone support'] },
  { name: 'Business' as const, price: 185, blurb: 'For limited companies.', popular: true, features: ['Annual accounts & CT600', 'Quarterly VAT returns', 'Payroll up to 5 staff', 'Confirmation statement', 'Dedicated accountant'] },
  { name: 'Enterprise' as const, price: 420, blurb: 'For growing teams and partnerships.', features: ['Everything in Business', 'Monthly management accounts', 'Payroll up to 50 staff', 'R&D tax credit claims', 'Quarterly advisory sessions'] },
];
