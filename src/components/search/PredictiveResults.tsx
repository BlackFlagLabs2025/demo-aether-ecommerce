import React from "react";
import {
  searchProducts,
  getPredictiveSuggestions,
  SearchResult,
} from "../../lib/searchEngine";
import { formatPrice } from "../../lib/pricingLogic";
import { Badge } from "../ui/Badge";

interface PredictiveResultsProps {
  query: string;
  onProductClick: (productId: string) => void;
  onSuggestionClick: (suggestion: string) => void;
}

export function PredictiveResults({
  query,
  onProductClick,
  onSuggestionClick,
}: PredictiveResultsProps) {
  const results = searchProducts(query);
  const suggestions = getPredictiveSuggestions(query);

  if (!query) {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-bold text-cyan-400 mb-4">
            Trending Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(suggestion.query)}
                className="px-4 py-2 bg-zinc-900 border border-cyan-500/30 rounded-lg text-zinc-300 hover:text-cyan-400 hover:border-cyan-400 transition-all"
              >
                <span className="mr-2">🔥</span>
                {suggestion.query}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 mb-4">
            <svg
              className="w-10 h-10 text-cyan-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Start typing to search
          </h3>
          <p className="text-zinc-400">
            AI-powered search will find exactly what you need
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {suggestions.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-zinc-400 mb-3">
            Suggestions
          </h3>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(suggestion.query)}
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-700 rounded-lg text-sm text-zinc-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all flex items-center gap-2"
              >
                {suggestion.type === "trending" && "🔥"}
                {suggestion.type === "history" && "🕐"}
                {suggestion.type === "ai" && "✨"}
                {suggestion.query}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-medium text-zinc-400 mb-3">
          Results ({results.length})
        </h3>

        {results.length === 0 ? (
          <div className="text-center py-12 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-800 mb-4">
              <svg
                className="w-8 h-8 text-zinc-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              No results found
            </h3>
            <p className="text-zinc-400">
              Try different keywords or browse our categories
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {results.slice(0, 8).map((result) => (
              <SearchResultItem
                key={result.product.id}
                result={result}
                onClick={() => onProductClick(result.product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SearchResultItem({
  result,
  onClick,
}: {
  result: SearchResult;
  onClick: () => void;
}) {
  const { product, relevance, matchType } = result;

  const matchColors = {
    exact: "border-green-500/50 bg-green-500/10",
    partial: "border-cyan-500/50 bg-cyan-500/10",
    fuzzy: "border-purple-500/50 bg-purple-500/10",
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 p-4 bg-zinc-900 border rounded-xl
        hover:border-cyan-500/50 transition-all group text-left
        ${matchColors[matchType]}
      `}
    >
      <div className="w-16 h-16 bg-black rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
            {product.name}
          </h4>
          {product.trending && (
            <Badge variant="neon" size="sm">
              TRENDING
            </Badge>
          )}
        </div>
        <p className="text-xs text-cyan-400/80 font-mono mb-1">
          {product.cyberDescription}
        </p>
        <p className="text-sm text-zinc-400 line-clamp-1">
          {product.description}
        </p>
      </div>

      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <div className="text-xl font-bold text-cyan-400">
          {formatPrice(product.price)}
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xs text-zinc-500">
            {Math.round(relevance)}% match
          </div>
          {!product.inStock && (
            <Badge variant="danger" size="sm">
              OUT OF STOCK
            </Badge>
          )}
        </div>
      </div>
    </button>
  );
}
