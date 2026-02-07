import React, { useState } from "react";
import { SearchBar } from "../components/search/SearchBar";
import { PredictiveResults } from "../components/search/PredictiveResults";
import { Button } from "../components/ui/Button";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleProductClick = (productId: string) => {
    window.location.href = `/product/${productId}`;
  };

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
              <Button variant="ghost" onClick={() => (window.location.href = "/")}>
                ← Back to Shop
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
              <h1 className="text-5xl font-bold text-white mb-4">
                Search Products
              </h1>
              <p className="text-xl text-zinc-400">
                AI-powered search to find exactly what you need
              </p>
            </div>

            <div className="mb-8">
              <SearchBar
                onSearch={setSearchQuery}
                placeholder="Search for products..."
              />
            </div>

            <PredictiveResults
              query={searchQuery}
              onProductClick={handleProductClick}
              onSuggestionClick={setSearchQuery}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
