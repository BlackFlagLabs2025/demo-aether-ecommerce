import { useState, useEffect } from "react";
import { AdminLayout } from "../../components/dashboard/AdminLayout";
import { Card, CardHeader, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { getOrderStats, getOrderHistory } from "../../lib/commerceEngine";
import { mockProducts } from "../../lib/mockProducts";
import { formatPrice } from "../../lib/pricingLogic";

export default function DashboardAnalytics() {
  const [stats, setStats] = useState(getOrderStats());
  const [orders, setOrders] = useState(getOrderHistory());

  useEffect(() => {
    // Update stats periodically
    const interval = setInterval(() => {
      setStats(getOrderStats());
      setOrders(getOrderHistory());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Calculate top products from orders
  const productSales: Record<string, { name: string; count: number; revenue: number }> = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      const id = item.product.id;
      if (!productSales[id]) {
        productSales[id] = { name: item.product.name, count: 0, revenue: 0 };
      }
      productSales[id].count += item.quantity;
      productSales[id].revenue += item.product.price * item.quantity;
    });
  });

  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1].revenue - a[1].revenue)
    .slice(0, 5);

  // Calculate daily revenue (mock data for visualization)
  const dailyRevenue = [
    { day: "Mon", revenue: 12450 },
    { day: "Tue", revenue: 15780 },
    { day: "Wed", revenue: 18920 },
    { day: "Thu", revenue: 14560 },
    { day: "Fri", revenue: 22340 },
    { day: "Sat", revenue: 28900 },
    { day: "Sun", revenue: 19870 },
  ];
  const maxRevenue = Math.max(...dailyRevenue.map(d => d.revenue));

  // Category distribution
  const categoryStats: Record<string, number> = {};
  mockProducts.forEach(p => {
    categoryStats[p.category] = (categoryStats[p.category] || 0) + 1;
  });

  const conversionRate = stats.total > 0 ? ((stats.completed / stats.total) * 100).toFixed(1) : "0";
  const avgOrderValue = stats.completed > 0 ? stats.revenue / stats.completed : 0;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h2>
          <p className="text-zinc-400">Real-time insights into your commerce performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <Badge variant="success" size="sm">
                  +12.5%
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {formatPrice(stats.revenue)}
              </div>
              <div className="text-sm text-zinc-400">Total Revenue</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <Badge variant="neon" size="sm">
                  LIVE
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {stats.total}
              </div>
              <div className="text-sm text-zinc-400">Total Orders</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <Badge variant="success" size="sm">
                  {conversionRate}%
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {conversionRate}%
              </div>
              <div className="text-sm text-zinc-400">Conversion Rate</div>
            </CardContent>
          </Card>

          <Card glassEffect hover glow>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <Badge variant="warning" size="sm">
                  AVG
                </Badge>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {formatPrice(avgOrderValue)}
              </div>
              <div className="text-sm text-zinc-400">Avg Order Value</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">Weekly Revenue</h3>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between h-48 gap-2">
                {dailyRevenue.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-zinc-800 rounded-t-lg relative" style={{ height: '160px' }}>
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t-lg transition-all duration-500"
                        style={{ height: `${(day.revenue / maxRevenue) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-zinc-400">{day.day}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Status Distribution */}
          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">Order Status</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-zinc-400">Completed</span>
                    <span className="text-green-400 font-bold">{stats.completed}</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-zinc-400">Processing</span>
                    <span className="text-yellow-400 font-bold">{stats.processing}</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-500 rounded-full transition-all duration-500"
                      style={{ width: `${stats.total > 0 ? (stats.processing / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-zinc-400">Pending</span>
                    <span className="text-cyan-400 font-bold">{stats.pending}</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: `${stats.total > 0 ? (stats.pending / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-zinc-400">Failed</span>
                    <span className="text-red-400 font-bold">{stats.failed}</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full transition-all duration-500"
                      style={{ width: `${stats.total > 0 ? (stats.failed / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Products */}
          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">Top Products</h3>
            </CardHeader>
            <CardContent>
              {topProducts.length === 0 ? (
                <div className="text-center py-8 text-zinc-500">
                  No sales data yet. Orders will appear here.
                </div>
              ) : (
                <div className="space-y-4">
                  {topProducts.map(([id, data], index) => (
                    <div key={id} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-white truncate">{data.name}</div>
                        <div className="text-sm text-zinc-500">{data.count} sold</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-cyan-400">{formatPrice(data.revenue)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card glassEffect>
            <CardHeader>
              <h3 className="text-xl font-bold text-white">Product Categories</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(categoryStats).map(([category, count]) => {
                  const percentage = (count / mockProducts.length) * 100;
                  return (
                    <div key={category}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-white capitalize">{category}</span>
                        <span className="text-zinc-400">{count} products</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Alerts */}
        <Card glassEffect>
          <CardHeader>
            <h3 className="text-xl font-bold text-white">Inventory Alerts</h3>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {mockProducts.filter(p => p.inventoryStatus === 'low' || p.inventoryStatus === 'out').map(product => (
                <div key={product.id} className="flex items-center gap-4 p-4 bg-zinc-800/50 rounded-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{product.name}</div>
                    <div className="text-sm text-zinc-500">{product.inventoryCount} in stock</div>
                  </div>
                  <Badge variant={product.inventoryStatus === 'out' ? 'danger' : 'warning'} size="sm">
                    {product.inventoryStatus === 'out' ? 'OUT' : 'LOW'}
                  </Badge>
                </div>
              ))}
              {mockProducts.filter(p => p.inventoryStatus === 'low' || p.inventoryStatus === 'out').length === 0 && (
                <div className="col-span-3 text-center py-8 text-zinc-500">
                  All products have healthy inventory levels
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
