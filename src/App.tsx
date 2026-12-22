import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { SupportPage } from './pages/SupportPage';

function AppShell() {
  const { page } = useStore();

  if (page === 'checkout') {
    return (
      <>
        <CheckoutPage />
        <AuthModal />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header />
      <div className="flex-1">
        {page === 'home' && <HomePage />}
        {page === 'shop' && <ShopPage />}
        {page === 'product' && <ProductDetailPage />}
        {page === 'support' && <SupportPage />}
      </div>
      <Footer showNewsletter={page === 'home'} />
      <CartDrawer />
      <AuthModal />
      <QuickViewModal />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
