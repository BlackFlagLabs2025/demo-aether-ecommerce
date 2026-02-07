import React from "react";
import { AdminLayout } from "../../components/dashboard/AdminLayout";
import { Card, CardHeader, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { mockProducts } from "../../lib/mockProducts";
import { formatPrice } from "../../lib/pricingLogic";

export default function DashboardOverview() {
  const totalProducts = mockProducts.length;
  const inStockProducts = mockProducts.filter((p) => p.inStock).length;
  const trendingProducts = mockProducts.filter((p) => p.trending).length;
  const totalValue = mockProducts.reduce((sum, p) => sum + p.price, 0);
  const avgDemand =
    mockProducts.reduce((sum, p) => sum + p.demandLevel, 0) / totalProducts;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome to Aether Dashboard
          </h2>
          <p className="text-zinc-400">
            Real-time overview of your commerce engine
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <Badge variant="neon" size="sm">
                  LIVE
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {totalProducts}
              </div>
              <div className="text-sm text-zinc-400">Total Products</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <Badge variant="success" size="sm">
                  {Math.round((inStockProducts / totalProducts) * 100)}%
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {inStockProducts}
              </div>
              <div className="text-sm text-zinc-400">In Stock</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-purple-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <Badge variant="neon" size="sm">
                  🔥
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {trendingProducts}
              </div>
              <div className="text-sm text-zinc-400">Trending</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-yellow-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <Badge variant="warning" size="sm">
                  AVG
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {formatPrice(totalValue / totalProducts)}
              </div>
              <div className="text-sm text-zinc-400">Avg Price</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">System Status</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white">Commerce Engine</span>
                  </div>
                  <Badge variant="success" size="sm">
                    ONLINE
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white">Pricing Engine</span>
                  </div>
                  <Badge variant="success" size="sm">
                    ACTIVE
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white">Search Engine</span>
                  </div>
                  <Badge variant="success" size="sm">
                    ONLINE
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white">Instant Checkout</span>
                  </div>
                  <Badge variant="success" size="sm">
                    READY
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">
                Demand Distribution
              </h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-zinc-400">Average Demand Level</span>
                  <span className="text-cyan-400 font-bold">
                    {Math.round(avgDemand * 100)}%
                  </span>
                </div>

                <div className="space-y-3">
                  {mockProducts.slice(0, 5).map((product) => (
                    <div key={product.id}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-white truncate max-w-[200px]">
                          {product.name}
                        </span>
                        <span className="text-zinc-400">
                          {Math.round(product.demandLevel * 100)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                          style={{ width: `${product.demandLevel * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card glassEffect>
          <CardHeader>
            <h3 className="text-xl font-bold text-white">Quick Actions</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/dashboard/products">
                <button className="w-full p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/20 transition-all text-left group">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg
                      className="w-6 h-6 text-cyan-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                  </div>
                  <h4 className="text-white font-bold mb-1">Manage Products</h4>
                  <p className="text-sm text-zinc-400">
                    Edit inventory and details
                  </p>
                </button>
              </a>

              <a href="/dashboard/orders">
                <button className="w-full p-6 bg-purple-500/10 border border-purple-500/30 rounded-xl hover:bg-purple-500/20 transition-all text-left group">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg
                      className="w-6 h-6 text-purple-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <h4 className="text-white font-bold mb-1">View Orders</h4>
                  <p className="text-sm text-zinc-400">
                    Monitor order stream
                  </p>
                </button>
              </a>

              <button className="w-full p-6 bg-pink-500/10 border border-pink-500/30 rounded-xl hover:bg-pink-500/20 transition-all text-left group">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-pink-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-1">Analytics</h4>
                <p className="text-sm text-zinc-400">View detailed reports</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
