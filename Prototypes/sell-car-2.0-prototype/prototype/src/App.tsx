import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import { LanguageProvider, useLang } from './contexts/LanguageContext';
import { AccountProvider } from './contexts/AccountContext';
import Header from './components/shared/Header';
import LandingPage from './pages/LandingPage';
import WizardPage from './pages/WizardPage';
import CarDetailPage from './pages/CarDetailPage';
import AccountPage from './pages/AccountPage';
import AuctionPage from './pages/AuctionPage';
import './styles/global.css';

const HEADERLESS_ROUTES = ['/auction'];

function AppContent() {
  const { isRTL } = useLang();
  const location = useLocation();
  const showHeader = !HEADERLESS_ROUTES.includes(location.pathname);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      {showHeader && <Header />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/wizard" element={<WizardPage />} />
        <Route path="/car/:id" element={<CarDetailPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/auction" element={<AuctionPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AccountProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AccountProvider>
    </LanguageProvider>
  );
}
