import React, { useState, useEffect } from "react";
import { getTrendingProducts } from "../../lib/mockProducts";
import { Button } from "../ui/Button";

export function HeroShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trendingProducts = getTrendingProducts();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trendingProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [trendingProducts.length]);

  const currentProduct = trendingProducts[currentIndex];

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
              <Button variant="neon" size="lg">
                Explore Products
              </Button>
              <Button variant="ghost" size="lg">
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur-3xl opacity-30 animate-pulse" />

            <div className="relative bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8 transition-all duration-500">
              <div className="aspect-square bg-zinc-900 rounded-xl overflow-hidden mb-6 border border-white/10">
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white">
                  {currentProduct.name}
                </h3>
                <p className="text-cyan-400 text-sm font-mono">
                  {currentProduct.cyberDescription}
                </p>
                <div className="flex items-center justify-between pt-4">
                  <span className="text-3xl font-bold text-cyan-400">
                    ${currentProduct.price}
                  </span>
                  <Button variant="primary">Quick Add</Button>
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
