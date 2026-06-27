import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { NewLandingPage } from './pages/NewLandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { AccountTypePage } from './pages/AccountTypePage';
import { SignupPage } from './pages/SignupPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { VerificationPage } from './pages/VerificationPage';
import { LawyersPage } from './pages/LawyersPage';
import { LawyerProfilePage } from './pages/LawyerProfilePage';
import { LegalProceduresPage } from './pages/LegalProceduresPage';
import { LawExplorerPage } from './pages/LawExplorerPage';
import { DocumentAnalyzerPage } from './pages/DocumentAnalyzerPage';
import { ChatPage } from './pages/ChatPage';
import { SavedPage } from './pages/SavedPage';
import { SettingsPage } from './pages/SettingsPage';
import { FileComplaintPage } from './pages/FileComplaintPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<NewLandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/account-type" element={<AccountTypePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route path="/lawyers" element={<LawyersPage />} />
        <Route path="/lawyers/:id" element={<LawyerProfilePage />} />
        <Route path="/procedures" element={<LegalProceduresPage />} />
        <Route path="/law-explorer" element={<LawExplorerPage />} />
        <Route path="/documents" element={<DocumentAnalyzerPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/complaint" element={<FileComplaintPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
