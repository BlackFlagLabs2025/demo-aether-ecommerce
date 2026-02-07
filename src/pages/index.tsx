import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeroShowcase } from "../components/storefront/HeroShowcase";
import { ProductGrid } from "../components/storefront/ProductGrid";
import { CategoryStrip } from "../components/storefront/CategoryStrip";
import { CartDrawer } from "../components/commerce/CartDrawer";
import { CheckoutPanel } from "../components/commerce/CheckoutPanel";
import { SearchBar } from "../components/search/SearchBar";
import { SearchOverlay } from "../components/search/SearchOverlay";
import { PredictiveResults } from "../components/search/PredictiveResults";
import { getProductsByCategory, Product } from "../lib/mockProducts";
import { addToCart, getCartItemCount, clearCart, subscribeToCart } from "../lib/commerceEngine";
import { Button } from "../components/ui/Button";
import { useToast } from "../components/ui/Toast";

export default function HomePage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(getCartItemCount());
  const productsSectionRef = useRef<HTMLElement>(null);

  const products = getProductsByCategory(selectedCategory);

  // Subscribe to cart changes
  useEffect(() => {
    const unsubscribe = subscribeToCart((cart) => {
      setCartCount(cart.itemCount);
    });
    return unsubscribe;
  }, []);

  const handleQuickAdd = (product: Product) => {
    if (!product.inStock) {
      addToast("This product is currently out of stock", "warning");
      return;
    }
    addToCart(product, 1);
    addToast(`${product.name} added to cart`, "success");
  };

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  const handleSearchProductClick = (productId: string) => {
    setIsSearchOpen(false);
    navigate(`/product/${productId}`);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSuccess = (orderId: string) => {
    clearCart();
    setIsCheckoutOpen(false);
    addToast(`Order ${orderId} completed successfully!`, "success");
  };

  const scrollToProducts = () => {
    productsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(6,182,212,0.02)_25%,rgba(6,182,212,0.02)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.02)_75%,rgba(6,182,212,0.02)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />

      <div className="relative">
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-cyan-500/30">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link to="/">
                <div>
                  <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                    AETHER
                  </h1>
                  <p className="text-xs text-zinc-500 mt-0.5">Commerce Engine</p>
                </div>
              </Link>

              <div className="flex-1 max-w-xl mx-8">
                <SearchBar
                  onSearch={setSearchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                />
              </div>

              <div className="flex items-center gap-4">
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
                      />
                    </svg>
                    Dashboard
                  </Button>
                </Link>

                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-3 rounded-xl bg-cyan-500/20 border border-cyan-500/50 hover:bg-cyan-500/30 transition-all"
                >
                  <svg
                    className="w-6 h-6 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {cartCount > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold">
                      {cartCount}
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12 space-y-12">
          <HeroShowcase onScrollToProducts={scrollToProducts} />

          <section>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Browse by Category
              </h2>
              <p className="text-zinc-400">
                Explore our curated collection of futuristic technology
              </p>
            </div>
            <CategoryStrip
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
            />
          </section>

          <section ref={productsSectionRef} id="products-section">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedCategory === "all"
                    ? "All Products"
                    : `${
                        selectedCategory.charAt(0).toUpperCase() +
                        selectedCategory.slice(1)
                      } Products`}
                </h2>
                <p className="text-zinc-400">
                  {products.length} product{products.length !== 1 ? "s" : ""}{" "}
                  available
                </p>
              </div>
            </div>
            <ProductGrid
              products={products}
              onQuickAdd={handleQuickAdd}
              onProductClick={handleProductClick}
            />
          </section>
        </main>

        <footer className="border-t border-cyan-500/30 bg-zinc-900/50 backdrop-blur-xl mt-20">
          <div className="container mx-auto px-6 py-12">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <Link to="/">
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
                    AETHER
                  </h3>
                </Link>
                <p className="text-sm text-zinc-400">
                  Commerce, engineered for the future.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Shop</h4>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li>
                    <button
                      onClick={scrollToProducts}
                      className="hover:text-cyan-400 transition-colors"
                    >
                      All Products
                    </button>
                  </li>
                  <li>
                    <Link to="/search?tag=trending" className="hover:text-cyan-400 transition-colors">
                      Trending
                    </Link>
                  </li>
                  <li>
                    <Link to="/search?tag=new" className="hover:text-cyan-400 transition-colors">
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={scrollToProducts}
                      className="hover:text-cyan-400 transition-colors"
                    >
                      Categories
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li>
                    <Link to="/help" className="hover:text-cyan-400 transition-colors">
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link to="/shipping" className="hover:text-cyan-400 transition-colors">
                      Shipping Info
                    </Link>
                  </li>
                  <li>
                    <Link to="/returns" className="hover:text-cyan-400 transition-colors">
                      Returns
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-cyan-400 transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li>
                    <Link to="/about" className="hover:text-cyan-400 transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/careers" className="hover:text-cyan-400 transition-colors">
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="hover:text-cyan-400 transition-colors">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-cyan-400 transition-colors">
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-zinc-500">
              © 2025 Aether Commerce Engine. All rights reserved.
            </div>
          </div>
        </footer>

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
        />

        <CheckoutPanel
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={handleCheckoutSuccess}
        />

        <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)}>
          <div className="mb-6">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder="Search for products..."
            />
          </div>
          <PredictiveResults
            query={searchQuery}
            onProductClick={handleSearchProductClick}
            onSuggestionClick={setSearchQuery}
          />
        </SearchOverlay>
      </div>
    </div>
  );
}
