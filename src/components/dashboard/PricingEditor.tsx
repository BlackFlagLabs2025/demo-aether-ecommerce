import React, { useState } from "react";
import { mockProducts } from "../../lib/mockProducts";
import { getPriceBreakdown, formatPrice } from "../../lib/pricingLogic";
import { Card, CardHeader, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";

export function PricingEditor() {
  const [selectedProductId, setSelectedProductId] = useState(mockProducts[0].id);
  const [quantity, setQuantity] = useState(1);

  const selectedProduct = mockProducts.find((p) => p.id === selectedProductId);
  const breakdown = selectedProduct
    ? getPriceBreakdown(selectedProduct, quantity)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white">Dynamic Pricing Editor</h3>
        <p className="text-sm text-zinc-400 mt-1">
          Preview and manage AI-driven price adjustments
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card glassEffect>
          <CardHeader>
            <h4 className="text-lg font-bold text-white">Product Selection</h4>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-cyan-400 mb-2">
                  Product
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full px-4 py-2 bg-black/40 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                >
                  {mockProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - {formatPrice(product.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-cyan-400 mb-2">
                  Quantity: {quantity}
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-xs text-zinc-500 mt-1">
                  <span>1</span>
                  <span>10</span>
                </div>
              </div>

              {selectedProduct && (
                <div className="pt-4 border-t border-white/10">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Base Price</span>
                      <span className="font-mono text-white">
                        {formatPrice(selectedProduct.basePrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Category</span>
                      <Badge variant="default" size="sm">
                        {selectedProduct.category}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Demand Level</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                            style={{
                              width: `${selectedProduct.demandLevel * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-white">
                          {Math.round(selectedProduct.demandLevel * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {breakdown && (
          <Card glassEffect>
            <CardHeader>
              <h4 className="text-lg font-bold text-white">Price Breakdown</h4>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-zinc-400">Base Total</span>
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
                        className="flex items-center justify-between text-sm bg-zinc-800/50 rounded-lg p-3"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              adjustment.amount < 0
                                ? "bg-green-400"
                                : "bg-red-400"
                            }`}
                          />
                          <span className="text-zinc-300">
                            {adjustment.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono ${
                              adjustment.amount < 0
                                ? "text-green-400"
                                : "text-red-400"
                            }`}
                          >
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
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 font-medium">
                        Total Savings
                      </span>
                      <span className="text-lg font-mono text-green-400">
                        {formatPrice(breakdown.savings)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t-2 border-cyan-500/30">
                  <span className="text-xl font-bold text-white">
                    Final Price
                  </span>
                  <span className="text-3xl font-bold text-cyan-400">
                    {formatPrice(breakdown.finalPrice)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Card glassEffect>
        <CardHeader>
          <h4 className="text-lg font-bold text-white">
            All Products Pricing Overview
          </h4>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400">
                    Product
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400">
                    Base Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400">
                    Current Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400">
                    Demand
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-cyan-400">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockProducts.map((product) => {
                  const breakdown = getPriceBreakdown(product, 1);
                  return (
                    <tr
                      key={product.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium text-white">
                          {product.name}
                        </div>
                        <div className="text-xs text-zinc-500">
                          {product.id}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-zinc-400">
                        {formatPrice(product.basePrice)}
                      </td>
                      <td className="py-3 px-4 font-mono text-cyan-400 font-bold">
                        {formatPrice(breakdown.finalPrice)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="w-20 h-2 bg-zinc-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                            style={{
                              width: `${product.demandLevel * 100}%`,
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {product.inStock ? (
                          <Badge variant="success" size="sm">
                            IN STOCK
                          </Badge>
                        ) : (
                          <Badge variant="danger" size="sm">
                            OUT
                          </Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
