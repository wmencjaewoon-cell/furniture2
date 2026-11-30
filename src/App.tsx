import { BrowserRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '@/i18n';
import { AppRoutes, navigatePromise } from '@/router';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingQuickLinks from '@/components/feature/FloatingQuickLinks';

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <a
          href="#main-content"
          className="focus-ring fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-background-50 px-4 py-3 text-sm font-semibold text-foreground-950 transition-transform focus:translate-y-0"
        >
          {i18n.t('skip')}
        </a>
        <Navbar />
        <main id="main-content">
          <AppRoutes externalNavigate={window.REACT_APP_NAVIGATE} navigatePromise={navigatePromise} />
        </main>
        <FloatingQuickLinks />
        <Footer />
      </BrowserRouter>
    </I18nextProvider>
  );
}
