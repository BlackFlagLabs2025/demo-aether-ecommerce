import React from "react";
import { Product } from "../../lib/mockProducts";
import {
  getPriceBreakdown,
  formatPrice,
  getPriceColor,
} from "../../lib/pricingLogic";
import { Card, CardHeader, CardContent } from "../ui/Card";

interface PriceMatrixProps {
  product: Product;
  quantity: number;
}

export function PriceMatrix({ product, quantity }: PriceMatrixProps) {
  const breakdown = getPriceBreakdown(product, quantity);

  return (
    <Card glassEffect>
      <CardHeader>
        <h3 className="text-xl font-bold text-white">Dynamic Price Matrix</h3>
        <p className="text-sm text-zinc-400 mt-1">
          AI-driven pricing with real-time adjustments
        </p>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="text-zinc-400">Base Price</span>
            <span className="text-lg font-mono text-white">
              {formatPrice(breakdown.basePrice)}
            </span>
          </div>

          {breakdown.adjustments.length > 0 && (
            <div className="space-y-3">
              <div className="text-sm font-medium text-cyan-400">
                Active Adjustments
              </div>
              {breakdown.adjustments.map((adjustment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        adjustment.amount < 0 ? "bg-green-400" : "bg-red-400"
                      }`}
                    />
                    <span className="text-zinc-300">{adjustment.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono ${getPriceColor(adjustment)}`}>
                      {adjustment.amount > 0 ? "+" : ""}
                      {formatPrice(adjustment.amount)}
                    </span>
                    <span
                      className={`text-xs ${
                        adjustment.percentage < 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      ({adjustment.percentage > 0 ? "+" : ""}
                      {adjustment.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {breakdown.savings > 0 && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-green-400 font-medium">Total Savings</span>
                <span className="text-lg font-mono text-green-400">
                  {formatPrice(breakdown.savings)}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t-2 border-cyan-500/30">
            <span className="text-xl font-bold text-white">Final Price</span>
            <span className="text-3xl font-bold text-cyan-400">
              {formatPrice(breakdown.finalPrice)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <svg
              className="w-4 h-4 text-cyan-500 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>Prices update in real-time based on market conditions</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
