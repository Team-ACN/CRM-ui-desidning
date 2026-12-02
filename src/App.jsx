import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import AgentsPage from './components/Agents/AgentsPage';
import LeadsPage from './components/Leads/LeadsPage';
import PropertiesPage from './components/Properties/PropertiesPage';
import RequirementsPage from './components/Requirements/RequirementsPage';
import EnquiriesPage from './components/Enquiries/EnquiriesPage';
import QCDashboardPage from './components/QCDashboard/QCDashboardPage';
import FinancePage from './components/Finance/FinancePage';
import CmsShell from './components/CMS/CmsShell';
import CmsCohortsPage from './components/CMS/CmsCohortsPage';
import CmsComponentsPage from './components/CMS/CmsComponentsPage';
import CmsTemplatesPage from './components/CMS/CmsTemplatesPage';
import CmsPopupsPage from './components/CMS/CmsPopupsPage';
import HomePage from './components/Home/HomePage';
import AgentDetailsPage from './components/Agents/AgentDetailsPage';
import BulkUploadPage from './components/BulkUpload/BulkUploadPage';
import AddInventoryPage from './components/AddInventory/AddInventoryPage';
import EdgeDashboardPage from './components/Edge/EdgeDashboardPage';
import EdgeHomeFeedPage from './components/Edge/EdgeHomeFeedPage';
import EdgePostsPage from './components/Edge/EdgePostsPage';
import EdgePostEditorPage from './components/Edge/EdgePostEditorPage';
import EdgeProjectsPage from './components/Edge/EdgeProjectsPage';
import EdgeDevelopersPage from './components/Edge/EdgeDevelopersPage';
import EdgeProjectEditorPage from './components/Edge/EdgeProjectEditorPage';
import EcPipelinePage from './components/Edge/EcPipelinePage';
import EcFilingEditorPage from './components/Edge/EcFilingEditorPage';
import LegalDocListPage from './components/LegalDoc/LegalDocListPage';
import LegalDocLeadsPage from './components/LegalDoc/LegalDocLeadsPage';
import LegalDocQualifyPage from './components/LegalDoc/LegalDocQualifyPage';
import LegalDocServicePage from './components/LegalDoc/LegalDocServicePage';
import LegalDocHomePage from './components/LegalDoc/LegalDocHomePage';
import LegalDocPage from './components/LegalDoc/LegalDocPage';
import LoanAgentsPage from './components/Loan/LoanAgentsPage';
import LoanLeadsPage from './components/Loan/LoanLeadsPage';
import LoanCasesPage from './components/Loan/LoanCasesPage';
import ReferralPage from './components/Referral/ReferralPage';
import AgentPayoutPage from './components/Referral/AgentPayoutPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/agents/:id" element={<AgentDetailsPage />} />
          <Route path="/leads" element={<LeadsPage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/new" element={<AddInventoryPage />} />
          <Route path="/bulk-upload" element={<BulkUploadPage />} />
          <Route path="/requirements" element={<RequirementsPage />} />
          <Route path="/enquiries" element={<EnquiriesPage />} />
          <Route path="/qc-dashboard" element={<QCDashboardPage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/cms" element={<CmsShell />}>
            <Route index element={<Navigate to="popups" replace />} />
            <Route path="cohorts" element={<CmsCohortsPage />} />
            <Route path="components" element={<CmsComponentsPage />} />
            <Route path="templates" element={<CmsTemplatesPage />} />
            <Route path="popups" element={<CmsPopupsPage />} />
          </Route>
          <Route path="/edge" element={<EdgeDashboardPage />} />
          <Route path="/edge/home" element={<EdgeHomeFeedPage />} />
          <Route path="/edge/posts" element={<EdgePostsPage />} />
          <Route path="/edge/posts/new" element={<EdgePostEditorPage />} />
          <Route path="/edge/posts/:id" element={<EdgePostEditorPage />} />
          <Route path="/edge/projects" element={<EdgeProjectsPage />} />
          <Route path="/edge/project/developers" element={<EdgeDevelopersPage />} />
          <Route path="/edge/projects/new" element={<EdgeProjectEditorPage />} />
          <Route path="/edge/projects/:id" element={<EdgeProjectEditorPage />} />
          <Route path="/ec" element={<EcPipelinePage />} />
          <Route path="/ec/:id" element={<EcFilingEditorPage />} />
          <Route path="/legal-doc" element={<Navigate to="/legal-doc/lead" replace />} />
          <Route path="/legal-doc/home" element={<LegalDocHomePage />} />
          <Route path="/legal-doc/lead" element={<LegalDocLeadsPage />} />
          <Route path="/legal-doc/qualify" element={<LegalDocQualifyPage />} />
          <Route path="/legal-doc/service" element={<LegalDocServicePage />} />
          <Route path="/legal-doc/agent/:id" element={<LegalDocPage />} />
          <Route path="/legal-doc/:stage" element={<LegalDocListPage />} />
          <Route path="/loan" element={<Navigate to="/loan/agents" replace />} />
          <Route path="/loan/agents" element={<LoanAgentsPage />} />
          <Route path="/loan/leads" element={<LoanLeadsPage />} />
          <Route path="/loan/cases" element={<LoanCasesPage />} />
          <Route path="/rewards" element={<Navigate to="/rewards/credited" replace />} />
          <Route path="/rewards/credited" element={<ReferralPage key="credited" kind="credited" />} />
          <Route path="/rewards/payout" element={<AgentPayoutPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
