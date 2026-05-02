import { Toaster } from '@/components/ui/toaster';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';

import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { Toaster as SonnerToaster } from 'sonner';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/dashboard/DashboardLayout';

// Public pages
import Home from './pages/Home';
import Vitrine from './pages/Vitrine';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import IAKids from './pages/IAKids';
import ExchangePolicy from './pages/ExchangePolicy';

// Dashboard pages
import Overview from './pages/dashboard/Overview';
import Products from './pages/dashboard/Products';
import DashCategories from './pages/dashboard/DashCategories';
import DashOrders from './pages/dashboard/DashOrders';
import DashSettings from './pages/dashboard/DashSettings';
import DashAI from './pages/dashboard/DashAI';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      {/* Public routes with shared layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/vitrine" element={<Vitrine />} />
        <Route path="/produto/:id" element={<ProductDetail />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/ia-kids" element={<IAKids />} />
        <Route path="/politica-de-troca" element={<ExchangePolicy />} />
      </Route>

      {/* Dashboard routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="produtos" element={<Products />} />
        <Route path="categorias" element={<DashCategories />} />
        <Route path="pedidos" element={<DashOrders />} />
        <Route path="configuracoes" element={<DashSettings />} />
        <Route path="ia" element={<DashAI />} />
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <SonnerToaster position="top-right" richColors />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;