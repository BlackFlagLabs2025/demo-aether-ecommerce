import React, { useState, useEffect } from "react";
import { simulateOrderStream, Order, stopOrderStream } from "../../lib/commerceEngine";
import { formatPrice } from "../../lib/pricingLogic";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardHeader, CardContent } from "../ui/Card";

export function OrderStream() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    return () => {
      stopOrderStream();
    };
  }, []);

  const toggleStream = () => {
    if (isStreaming) {
      stopOrderStream();
      setIsStreaming(false);
    } else {
      simulateOrderStream((order) => {
        setOrders((prev) => [order, ...prev.slice(0, 49)]);
      }, 2000);
      setIsStreaming(true);
    }
  };

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="success" size="sm">COMPLETED</Badge>;
      case "processing":
        return <Badge variant="warning" size="sm">PROCESSING</Badge>;
      case "pending":
        return <Badge variant="default" size="sm">PENDING</Badge>;
      case "failed":
        return <Badge variant="danger" size="sm">FAILED</Badge>;
    }
  };

  const stats = {
    total: orders.length,
    completed: orders.filter((o) => o.status === "completed").length,
    processing: orders.filter((o) => o.status === "processing").length,
    failed: orders.filter((o) => o.status === "failed").length,
    revenue: orders
      .filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + o.total, 0),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Real-Time Order Stream</h3>
          <p className="text-sm text-zinc-400 mt-1">
            Live simulation of incoming orders
          </p>
        </div>
        <Button
          variant={isStreaming ? "danger" : "neon"}
          onClick={toggleStream}
        >
          {isStreaming ? (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
                />
              </svg>
              Stop Stream
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Start Stream
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card glassEffect>
          <CardContent className="p-4">
            <div className="text-sm text-zinc-400 mb-1">Total Orders</div>
            <div className="text-2xl font-bold text-white">{stats.total}</div>
          </CardContent>
        </Card>

        <Card glassEffect>
          <CardContent className="p-4">
            <div className="text-sm text-zinc-400 mb-1">Completed</div>
            <div className="text-2xl font-bold text-green-400">
              {stats.completed}
            </div>
          </CardContent>
        </Card>

        <Card glassEffect>
          <CardContent className="p-4">
            <div className="text-sm text-zinc-400 mb-1">Processing</div>
            <div className="text-2xl font-bold text-yellow-400">
              {stats.processing}
            </div>
          </CardContent>
        </Card>

        <Card glassEffect>
          <CardContent className="p-4">
            <div className="text-sm text-zinc-400 mb-1">Failed</div>
            <div className="text-2xl font-bold text-red-400">{stats.failed}</div>
          </CardContent>
        </Card>

        <Card glassEffect>
          <CardContent className="p-4">
            <div className="text-sm text-zinc-400 mb-1">Revenue</div>
            <div className="text-2xl font-bold text-cyan-400">
              {formatPrice(stats.revenue)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card glassEffect>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-white">Order Log</h4>
            {isStreaming && (
              <div className="flex items-center gap-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Streaming Live
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {orders.length === 0 ? (
              <div className="text-center py-12">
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
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  No orders yet
                </h3>
                <p className="text-zinc-400">
                  Click "Start Stream" to simulate live orders
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="font-mono text-cyan-400 text-sm">
                        {order.id}
                      </div>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {new Date(order.timestamp).toLocaleTimeString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-zinc-400 mb-1">
                        Customer: {order.customer}
                      </div>
                      <div className="text-xs text-zinc-500">
                        {order.items.length} item
                        {order.items.length !== 1 ? "s" : ""}
                      </div>
                    </div>
                    <div className="text-xl font-bold text-cyan-400">
                      {formatPrice(order.total)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
