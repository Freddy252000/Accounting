# ClearLedger UK – Accounting website, client portal & admin panel

Frontend-only demo built with **React 18 + TypeScript + Vite**. All data is mock data held in memory; nothing is sent to a server.

## Run

```powershell
npm install
npm run dev
```

Open http://localhost:5173, then click **Client Login** and pick:

- **Client portal** (`/portal`): signed in as James Whitmore (Whitmore Digital Ltd)
- **Practice admin panel** (`/admin`): signed in as Olivia Bennett (Managing Partner)

No password is needed. The chosen role is kept in `sessionStorage` until you sign out.

## What's included

| Area | Pages |
| --- | --- |
| Public website | Home, Services, Pricing (monthly/annual toggle + FAQ), About, Contact, Login |
| Client portal | Dashboard, Tax filings, Self Assessment (stepper + tax estimate), VAT return (9-box + approve/submit), HMRC deadlines, Documents (drag-and-drop upload), Messages, Billing, Settings |
| Admin panel | Overview (KPIs, revenue chart, filings pipeline, workload, activity), Clients (search/filter/add), Client detail, Filings (change status / reassign), Deadlines board, Document review queue, Invoices (create / send / mark paid), Messages, Team, Settings |

Actions such as approving a VAT return, uploading files, sending messages or adding clients update the shared in-memory store, so changes appear across the portal and admin panel until you reload.

## Structure

```
src/
  data/mock.ts            all mock data (anchored to TODAY = 2026-11-23)
  context/DataContext.tsx in-memory store + mutations (swap for API calls later)
  context/AuthContext.tsx mock role-based login
  components/             UI kit (cards, badges, modal, toast, dropzone), MessageCenter, VatSummary
  layouts/                PublicLayout, AppShell (shared sidebar shell), PortalLayout, AdminLayout
  pages/public|portal|admin
  styles/global.css       design tokens + all styles
```

## Next steps for a real backend

Replace the functions in `DataContext.tsx` with API calls, replace `AuthContext` with real authentication, and swap `TODAY` in `mock.ts` for the current date.
