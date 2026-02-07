import { Product } from "./mockProducts";

export interface PriceAdjustment {
  type: "demand" | "inventory" | "ai" | "bundle" | "promotion";
  label: string;
  amount: number;
  percentage: number;
}

export interface PriceBreakdown {
  basePrice: number;
  adjustments: PriceAdjustment[];
  finalPrice: number;
  savings: number;
}

export function getDynamicAdjustment(product: Product): PriceAdjustment {
  const demandSurge = product.demandLevel;

  if (demandSurge > 0.9) {
    return {
      type: "demand",
      label: "High Demand Surge",
      amount: product.basePrice * 0.15,
      percentage: 15,
    };
  } else if (demandSurge > 0.7) {
    return {
      type: "demand",
      label: "Elevated Demand",
      amount: product.basePrice * 0.08,
      percentage: 8,
    };
  } else if (demandSurge < 0.5) {
    return {
      type: "demand",
      label: "Low Demand Optimization",
      amount: -(product.basePrice * 0.12),
      percentage: -12,
    };
  }

  return {
    type: "demand",
    label: "Standard Pricing",
    amount: 0,
    percentage: 0,
  };
}

export function applyCyberDiscount(product: Product): PriceAdjustment {
  const hour = new Date().getHours();

  if (hour >= 22 || hour <= 6) {
    return {
      type: "promotion",
      label: "Night Cycle Discount",
      amount: -(product.basePrice * 0.1),
      percentage: -10,
    };
  }

  if (product.trending) {
    return {
      type: "promotion",
      label: "Trending Item",
      amount: 0,
      percentage: 0,
    };
  }

  return {
    type: "promotion",
    label: "Standard Rate",
    amount: 0,
    percentage: 0,
  };
}

export function getInventoryAdjustment(product: Product): PriceAdjustment {
  if (!product.inStock) {
    return {
      type: "inventory",
      label: "Out of Stock",
      amount: 0,
      percentage: 0,
    };
  }

  const random = Math.random();

  if (random < 0.1) {
    return {
      type: "inventory",
      label: "Overstocked",
      amount: -(product.basePrice * 0.15),
      percentage: -15,
    };
  }

  return {
    type: "inventory",
    label: "In Stock",
    amount: 0,
    percentage: 0,
  };
}

export function getAIAdjustment(product: Product): PriceAdjustment {
  const aiPrediction = Math.sin(Date.now() / 100000) * 0.05;

  return {
    type: "ai",
    label: "AI Price Optimization",
    amount: product.basePrice * aiPrediction,
    percentage: Math.round(aiPrediction * 100),
  };
}

export function getBundleDiscount(quantity: number, basePrice: number): PriceAdjustment {
  if (quantity >= 5) {
    return {
      type: "bundle",
      label: "Bulk Order (5+)",
      amount: -(basePrice * 0.2),
      percentage: -20,
    };
  } else if (quantity >= 3) {
    return {
      type: "bundle",
      label: "Multi-Unit (3+)",
      amount: -(basePrice * 0.1),
      percentage: -10,
    };
  }

  return {
    type: "bundle",
    label: "Single Unit",
    amount: 0,
    percentage: 0,
  };
}

export function getFinalPrice(product: Product, quantity: number = 1): number {
  const breakdown = getPriceBreakdown(product, quantity);
  return Math.max(0, breakdown.finalPrice);
}

export function getPriceBreakdown(product: Product, quantity: number = 1): PriceBreakdown {
  const adjustments: PriceAdjustment[] = [];

  const dynamicAdj = getDynamicAdjustment(product);
  if (dynamicAdj.amount !== 0) adjustments.push(dynamicAdj);

  const cyberAdj = applyCyberDiscount(product);
  if (cyberAdj.amount !== 0) adjustments.push(cyberAdj);

  const inventoryAdj = getInventoryAdjustment(product);
  if (inventoryAdj.amount !== 0) adjustments.push(inventoryAdj);

  const aiAdj = getAIAdjustment(product);
  if (Math.abs(aiAdj.amount) > 0.01) adjustments.push(aiAdj);

  if (quantity > 1) {
    const bundleAdj = getBundleDiscount(quantity, product.basePrice);
    if (bundleAdj.amount !== 0) adjustments.push(bundleAdj);
  }

  const totalAdjustment = adjustments.reduce((sum, adj) => sum + adj.amount, 0);
  const finalPrice = (product.basePrice + totalAdjustment) * quantity;
  const savings = product.basePrice * quantity - finalPrice;

  return {
    basePrice: product.basePrice * quantity,
    adjustments,
    finalPrice,
    savings: Math.max(0, savings),
  };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function getPriceColor(adjustment: PriceAdjustment): string {
  if (adjustment.amount < 0) return "text-green-400";
  if (adjustment.amount > 0) return "text-red-400";
  return "text-cyan-400";
}
