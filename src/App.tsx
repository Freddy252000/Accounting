import type { ReactNode } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth, type Role } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import PortalLayout from './layouts/PortalLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Pricing from './pages/public/Pricing';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';

import PortalDashboard from './pages/portal/Dashboard';
import PortalFilings from './pages/portal/Filings';
import SelfAssessmentPage from './pages/portal/SelfAssessment';
import VatReturnPage from './pages/portal/VatReturn';
import PortalDeadlines from './pages/portal/Deadlines';
import PortalDocuments from './pages/portal/Documents';
import PortalMessages from './pages/portal/Messages';
import PortalBilling from './pages/portal/Billing';
import PortalSettings from './pages/portal/Settings';

import AdminDashboard from './pages/admin/Dashboard';
import AdminClients from './pages/admin/Clients';
import AdminClientDetail from './pages/admin/ClientDetail';
import AdminFilings from './pages/admin/Filings';
import AdminDeadlines from './pages/admin/Deadlines';
import AdminDocuments from './pages/admin/Documents';
import AdminInvoices from './pages/admin/Invoices';
import AdminMessages from './pages/admin/Messages';
import AdminTeam from './pages/admin/Team';
import AdminSettings from './pages/admin/Settings';

function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  const auth = useAuth();
  return auth.role === role ? <>{children}</> : <Navigate to="/login" replace />;
}

function NotFound() {
  return (
    <div className="empty" style={{ padding: '120px 20px' }}>
      <h1 style={{ fontSize: 48, color: 'var(--navy-800)' }}>404</h1>
      <p className="muted" style={{ margin: '8px 0 20px' }}>We couldn’t find that page.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      <Route path="login" element={<Login />} />

      <Route path="portal" element={<RequireRole role="client"><PortalLayout /></RequireRole>}>
        <Route index element={<PortalDashboard />} />
        <Route path="filings" element={<PortalFilings />} />
        <Route path="self-assessment" element={<SelfAssessmentPage />} />
        <Route path="vat" element={<VatReturnPage />} />
        <Route path="deadlines" element={<PortalDeadlines />} />
        <Route path="documents" element={<PortalDocuments />} />
        <Route path="messages" element={<PortalMessages />} />
        <Route path="billing" element={<PortalBilling />} />
        <Route path="settings" element={<PortalSettings />} />
      </Route>

      <Route path="admin" element={<RequireRole role="admin"><AdminLayout /></RequireRole>}>
        <Route index element={<AdminDashboard />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="clients/:id" element={<AdminClientDetail />} />
        <Route path="filings" element={<AdminFilings />} />
        <Route path="deadlines" element={<AdminDeadlines />} />
        <Route path="documents" element={<AdminDocuments />} />
        <Route path="invoices" element={<AdminInvoices />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="team" element={<AdminTeam />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
