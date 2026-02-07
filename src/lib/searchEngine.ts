import { Product, mockProducts } from "./mockProducts";

export interface SearchResult {
  product: Product;
  relevance: number;
  matchType: "exact" | "partial" | "fuzzy";
}

export interface PredictiveSuggestion {
  query: string;
  type: "trending" | "history" | "ai";
  confidence: number;
}

const trendingSearches = [
  "neural",
  "holographic",
  "quantum",
  "cyber",
  "plasma",
  "stealth",
  "biometric",
  "drone",
];

const searchHistory: string[] = [];

export function searchProducts(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const lowercaseQuery = query.toLowerCase();
  const results: SearchResult[] = [];

  if (!searchHistory.includes(query)) {
    searchHistory.unshift(query);
    if (searchHistory.length > 10) searchHistory.pop();
  }

  mockProducts.forEach((product) => {
    const nameMatch = product.name.toLowerCase().includes(lowercaseQuery);
    const descMatch = product.description.toLowerCase().includes(lowercaseQuery);
    const cyberMatch = product.cyberDescription.toLowerCase().includes(lowercaseQuery);
    const categoryMatch = product.category.toLowerCase().includes(lowercaseQuery);

    let relevance = 0;
    let matchType: "exact" | "partial" | "fuzzy" = "fuzzy";

    if (product.name.toLowerCase() === lowercaseQuery) {
      relevance = 100;
      matchType = "exact";
    } else if (nameMatch) {
      relevance = 80;
      matchType = "partial";
    } else if (cyberMatch) {
      relevance = 60;
      matchType = "partial";
    } else if (descMatch) {
      relevance = 40;
      matchType = "fuzzy";
    } else if (categoryMatch) {
      relevance = 30;
      matchType = "fuzzy";
    } else {
      const fuzzyScore = calculateFuzzyMatch(lowercaseQuery, product.name.toLowerCase());
      if (fuzzyScore > 0.5) {
        relevance = Math.round(fuzzyScore * 50);
        matchType = "fuzzy";
      }
    }

    if (product.trending) relevance += 10;
    if (product.inStock) relevance += 5;

    if (relevance > 0) {
      results.push({ product, relevance, matchType });
    }
  });

  return results.sort((a, b) => b.relevance - a.relevance);
}

export function getPredictiveSuggestions(query: string): PredictiveSuggestion[] {
  if (!query) {
    return trendingSearches.slice(0, 5).map((term) => ({
      query: term,
      type: "trending" as const,
      confidence: 0.9,
    }));
  }

  const lowercaseQuery = query.toLowerCase();
  const suggestions: PredictiveSuggestion[] = [];

  trendingSearches.forEach((term) => {
    if (term.startsWith(lowercaseQuery)) {
      suggestions.push({
        query: term,
        type: "trending",
        confidence: 0.85,
      });
    }
  });

  searchHistory.forEach((term) => {
    if (term.toLowerCase().startsWith(lowercaseQuery) && term !== query) {
      suggestions.push({
        query: term,
        type: "history",
        confidence: 0.75,
      });
    }
  });

  const aiSuggestions = generateAISuggestions(query);
  suggestions.push(...aiSuggestions);

  return suggestions
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 6)
    .filter((suggestion, index, self) =>
      index === self.findIndex((s) => s.query === suggestion.query)
    );
}

function generateAISuggestions(query: string): PredictiveSuggestion[] {
  const aiTerms = [
    "neural interface",
    "quantum computing",
    "holographic display",
    "cyber security",
    "plasma technology",
    "biometric sensors",
    "stealth systems",
    "ai-powered devices",
  ];

  return aiTerms
    .filter((term) => term.includes(query.toLowerCase()))
    .map((term) => ({
      query: term,
      type: "ai" as const,
      confidence: 0.7,
    }))
    .slice(0, 2);
}

function calculateFuzzyMatch(query: string, target: string): number {
  if (query === target) return 1;
  if (query.length === 0) return 0;

  let matches = 0;
  let position = 0;

  for (const char of query) {
    const index = target.indexOf(char, position);
    if (index !== -1) {
      matches++;
      position = index + 1;
    }
  }

  return matches / query.length;
}

export function getSearchStats() {
  return {
    totalProducts: mockProducts.length,
    trendingSearches: trendingSearches.slice(0, 5),
    recentSearches: searchHistory.slice(0, 5),
  };
}

export function clearSearchHistory() {
  searchHistory.length = 0;
}
