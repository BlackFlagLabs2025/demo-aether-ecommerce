import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { ToastProvider } from "./components/ui/Toast";
import { initializeCart } from "./lib/commerceEngine";

// Pages
import HomePage from "./pages/index";
import ProductPage from "./pages/product/[id]";
import SearchPage from "./pages/search";
import DashboardOverview from "./pages/dashboard/index";
import DashboardOrders from "./pages/dashboard/orders";
import DashboardProducts from "./pages/dashboard/products";
import DashboardAnalytics from "./pages/dashboard/analytics";
import NotFoundPage from "./pages/404";

// Info Pages
import HelpCenterPage from "./pages/info/help";
import ShippingPage from "./pages/info/shipping";
import ReturnsPage from "./pages/info/returns";
import ContactPage from "./pages/info/contact";
import AboutPage from "./pages/info/about";
import CareersPage from "./pages/info/careers";
import PrivacyPage from "./pages/info/privacy";
import TermsPage from "./pages/info/terms";

function App() {
  // Initialize cart from localStorage on app load
  useEffect(() => {
    initializeCart();
  }, []);

  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/search" element={<SearchPage />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/dashboard/orders" element={<DashboardOrders />} />
          <Route path="/dashboard/products" element={<DashboardProducts />} />
          <Route path="/dashboard/analytics" element={<DashboardAnalytics />} />

          {/* Info Pages */}
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/returns" element={<ReturnsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
