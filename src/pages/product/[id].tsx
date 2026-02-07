import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProductById, getRelatedProducts, getCategoryById } from "../../lib/mockProducts";
import { addToCart } from "../../lib/commerceEngine";
import { PriceMatrix } from "../../components/commerce/PriceMatrix";
import { InstantBuyButton } from "../../components/commerce/InstantBuyButton";
import { ProductCard } from "../../components/storefront/ProductCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useToast } from "../../components/ui/Toast";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const product = getProductById(id || "");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-3xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-zinc-400 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/">
            <Button variant="primary">Return to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);
  const category = getCategoryById(product.category);
  const images = product.images || [product.image];

  const handleAddToCart = () => {
    if (!product.inStock) {
      addToast("This product is currently out of stock", "warning");
      return;
    }
    addToCart(product, quantity);
    addToast(`${quantity}x ${product.name} added to cart`, "success");
  };

  const handleRelatedProductClick = (p: typeof product) => {
    navigate(`/product/${p.id}`);
    window.scrollTo(0, 0);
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
              <Button variant="ghost" onClick={() => navigate(-1)}>
                ← Back
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm mb-8">
            <Link to="/" className="text-zinc-400 hover:text-cyan-400 transition-colors">
              Home
            </Link>
            <svg className="w-4 h-4 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-zinc-400 capitalize">{category?.name || product.category}</span>
            <svg className="w-4 h-4 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-cyan-400">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-2xl overflow-hidden group">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                    <Badge variant="danger" size="lg">
                      OUT OF STOCK
                    </Badge>
                  </div>
                )}
                {product.inventoryStatus === 'low' && product.inStock && (
                  <div className="absolute top-4 left-4">
                    <Badge variant="warning" size="sm">
                      Only {product.inventoryCount} left
                    </Badge>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              </div>

              <div className="grid grid-cols-4 gap-3">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-black/40 border rounded-lg overflow-hidden transition-all ${
                      selectedImage === index
                        ? "border-cyan-400 shadow-lg shadow-cyan-500/50 ring-2 ring-cyan-400/50"
                        : "border-zinc-800 hover:border-cyan-500/50"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {product.trending && (
                    <Badge variant="neon" size="md">
                      🔥 TRENDING
                    </Badge>
                  )}
                  {product.inStock ? (
                    <Badge variant="success" size="md">
                      IN STOCK
                    </Badge>
                  ) : (
                    <Badge variant="danger" size="md">
                      OUT OF STOCK
                    </Badge>
                  )}
                  {product.tags.includes("new") && (
                    <Badge variant="neon" size="md">
                      NEW
                    </Badge>
                  )}
                </div>

                <h1 className="text-4xl font-bold text-white mb-3">
                  {product.name}
                </h1>

                <p className="text-lg text-cyan-400 font-mono mb-4">
                  {product.cyberDescription}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-zinc-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-white font-medium">{product.rating}</span>
                  <span className="text-zinc-400">({product.reviewsCount.toLocaleString()} reviews)</span>
                </div>

                <p className="text-zinc-300 text-lg leading-relaxed">
                  {product.longDescription || product.description}
                </p>
              </div>

              {/* Price and Add to Cart */}
              <div className="bg-zinc-900/50 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-bold text-cyan-400">
                    ${product.price}
                  </span>
                  {product.compareAtPrice && (
                    <>
                      <span className="text-xl text-zinc-500 line-through">
                        ${product.compareAtPrice}
                      </span>
                      <Badge variant="success" size="sm">
                        Save ${(product.compareAtPrice - product.price).toFixed(2)}
                      </Badge>
                    </>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-cyan-400 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                      disabled={!product.inStock}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="w-20 text-center px-4 py-3 bg-black/40 border border-cyan-500/30 rounded-lg text-white font-mono"
                      disabled={!product.inStock}
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                      disabled={!product.inStock}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <InstantBuyButton product={product} quantity={quantity} />
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className="flex-1"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </Button>
                </div>
              </div>

              <PriceMatrix product={product} quantity={quantity} />

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-zinc-800/50 border border-zinc-700 rounded-full text-sm text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Specifications */}
              <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  Technical Specifications
                </h3>
                <div className="space-y-3">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                    >
                      <span className="text-zinc-400">{key}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Related Products
                </h2>
                <p className="text-zinc-400">
                  More items you might be interested in
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.id}
                    product={relatedProduct}
                    onClick={handleRelatedProductClick}
                  />
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-cyan-500/30 bg-zinc-900/50 backdrop-blur-xl mt-20">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-zinc-500">
                © 2025 Aether Commerce Engine. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-zinc-400">
                <Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy</Link>
                <Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms</Link>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
