import React, { useState } from "react";
import { Product } from "../../lib/mockProducts";
import { formatPrice } from "../../lib/pricingLogic";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface ProductCardProps {
  product: Product;
  onQuickAdd?: (product: Product) => void;
  onClick?: (product: Product) => void;
}

export function ProductCard({ product, onQuickAdd, onClick }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-zinc-900/90 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(product)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {isHovered && (
        <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-xl pointer-events-none animate-pulse" />
      )}

      <div className="relative aspect-square bg-black/40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
            <Badge variant="danger" size="lg">
              OUT OF STOCK
            </Badge>
          </div>
        )}

        {product.trending && product.inStock && (
          <div className="absolute top-3 right-3">
            <Badge variant="neon" size="sm">
              TRENDING
            </Badge>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="relative p-5 space-y-3">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-xs text-cyan-400/80 font-mono">
            {product.cyberDescription}
          </p>
        </div>

        <p className="text-sm text-zinc-400 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div>
            <div className="text-2xl font-bold text-cyan-400">
              {formatPrice(product.price)}
            </div>
            {product.demandLevel > 0.7 && (
              <div className="text-xs text-zinc-500 mt-1">
                <span className="text-yellow-400">⚡</span> High demand
              </div>
            )}
          </div>

          {product.inStock && (
            <Button
              variant="primary"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd?.(product);
              }}
            >
              Quick Add
            </Button>
          )}
        </div>

        <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
}
