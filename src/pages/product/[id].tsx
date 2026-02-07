import React, { useState } from "react";
import { getProductById, getRelatedProducts } from "../../lib/mockProducts";
import { PriceMatrix } from "../../components/commerce/PriceMatrix";
import { InstantBuyButton } from "../../components/commerce/InstantBuyButton";
import { QuickAddButton } from "../../components/commerce/QuickAddButton";
import { ProductCard } from "../../components/storefront/ProductCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export default function ProductPage({ productId }: { productId: string }) {
  const product = getProductById(productId);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Product Not Found</h1>
          <a href="/">
            <Button variant="primary">Return to Shop</Button>
          </a>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);
  const images = [product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(6,182,212,0.02)_25%,rgba(6,182,212,0.02)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.02)_75%,rgba(6,182,212,0.02)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />

      <div className="relative">
        <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-cyan-500/30">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <a href="/">
                <div>
                  <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                    AETHER
                  </h1>
                  <p className="text-xs text-zinc-500 mt-0.5">Commerce Engine</p>
                </div>
              </a>
              <Button variant="ghost" onClick={() => window.history.back()}>
                ← Back to Shop
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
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
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-black/40 border rounded-lg overflow-hidden transition-all ${
                      selectedImage === index
                        ? "border-cyan-400 shadow-lg shadow-cyan-500/50"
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

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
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
                </div>

                <h1 className="text-4xl font-bold text-white mb-3">
                  {product.name}
                </h1>

                <p className="text-lg text-cyan-400 font-mono mb-6">
                  {product.cyberDescription}
                </p>

                <p className="text-zinc-300 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="bg-zinc-900/50 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-cyan-400 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors"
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
                      className="w-12 h-12 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-white transition-colors"
                      disabled={!product.inStock}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <InstantBuyButton product={product} quantity={quantity} />
                  <QuickAddButton product={product} />
                </div>
              </div>

              <PriceMatrix product={product} quantity={quantity} />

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
                    onClick={(p) =>
                      (window.location.href = `/product/${p.id}`)
                    }
                  />
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
