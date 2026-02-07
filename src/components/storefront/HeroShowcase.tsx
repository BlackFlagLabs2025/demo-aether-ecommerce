import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTrendingProducts, Product } from "../../lib/mockProducts";
import { addToCart } from "../../lib/commerceEngine";
import { Button } from "../ui/Button";
import { useToast } from "../ui/Toast";

interface HeroShowcaseProps {
  onScrollToProducts?: () => void;
}

export function HeroShowcase({ onScrollToProducts }: HeroShowcaseProps) {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [currentIndex, setCurrentIndex] = useState(0);
  const trendingProducts = getTrendingProducts();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trendingProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [trendingProducts.length]);

  const currentProduct = trendingProducts[currentIndex];

  const handleExploreProducts = () => {
    if (onScrollToProducts) {
      onScrollToProducts();
    } else {
      // Scroll to products section
      const productsSection = document.getElementById("products-section");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLearnMore = () => {
    navigate("/about");
  };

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

  if (!currentProduct) return null;

  return (
    <div className="relative min-h-[600px] overflow-hidden rounded-3xl border border-cyan-500/30">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-gradient-shift" />

      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(6,182,212,0.05)_25%,rgba(6,182,212,0.05)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.05)_75%,rgba(6,182,212,0.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px] animate-scanline" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded-full text-cyan-400 text-sm font-medium">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              SPOTLIGHT PRODUCT
            </div>

            <h1 className="text-6xl font-bold text-white leading-tight">
              Commerce, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                engineered
              </span>{" "}
              for <br />
              the future.
            </h1>

            <p className="text-xl text-zinc-300 max-w-lg">
              Experience the next generation of digital retail. Instant
              checkout, AI-driven pricing, and cyber-grade performance.
            </p>

            <div className="flex gap-4">
              <Button variant="neon" size="lg" onClick={handleExploreProducts}>
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Explore Products
              </Button>
              <Button variant="ghost" size="lg" onClick={handleLearnMore}>
                Learn More
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur-3xl opacity-30 animate-pulse" />

            <div className="relative bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8 transition-all duration-500">
              <div
                className="aspect-square bg-zinc-900 rounded-xl overflow-hidden mb-6 border border-white/10 cursor-pointer"
                onClick={() => handleProductClick(currentProduct)}
              >
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              <div className="space-y-3">
                <h3
                  className="text-2xl font-bold text-white cursor-pointer hover:text-cyan-400 transition-colors"
                  onClick={() => handleProductClick(currentProduct)}
                >
                  {currentProduct.name}
                </h3>
                <p className="text-cyan-400 text-sm font-mono">
                  {currentProduct.cyberDescription}
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(currentProduct.rating) ? 'text-yellow-400' : 'text-zinc-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-zinc-400">({currentProduct.reviewsCount})</span>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <div>
                    <span className="text-3xl font-bold text-cyan-400">
                      ${currentProduct.price}
                    </span>
                    {currentProduct.compareAtPrice && (
                      <span className="ml-2 text-lg text-zinc-500 line-through">
                        ${currentProduct.compareAtPrice}
                      </span>
                    )}
                  </div>
                  <Button
                    variant="primary"
                    onClick={() => handleQuickAdd(currentProduct)}
                    disabled={!currentProduct.inStock}
                  >
                    {currentProduct.inStock ? "Quick Add" : "Out of Stock"}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {trendingProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-cyan-400"
                      : "w-2 bg-zinc-700 hover:bg-zinc-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
    </div>
  );
}
