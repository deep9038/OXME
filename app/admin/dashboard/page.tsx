"use client";

import { useState, useEffect } from "react";
import { getAllProducts, getProductCountByCategory } from "@/lib/services/productService";
import { getRecentOrders, getOrderStats } from "@/lib/services/orderService";
import type { Order } from "@/lib/services/orderService";
import { formatPrice } from "@/lib/utils";
import { StatsCard } from "@/components/admin/StatsCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  BoxIcon,
  ShoppingBagIcon,
  DollarIcon,
  AlertIcon,
  Badge,
} from "@/components/ui";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/20 text-yellow-500",
  processing: "bg-blue-500/20 text-blue-500",
  shipped: "bg-purple-500/20 text-purple-500",
  delivered: "bg-green-500/20 text-green-500",
  cancelled: "bg-red-500/20 text-red-500",
};

function formatOrderDate(date: { toDate?: () => Date } | string): string {
  if (typeof date === "string") return new Date(date).toLocaleDateString();
  if (date && typeof date.toDate === "function") return date.toDate().toLocaleDateString();
  return "N/A";
}

export default function AdminDashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [productCount, setProductCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState<Record<string, number>>({});
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [orderStats, setOrderStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const [products, catCount, orders, stats] = await Promise.all([
          getAllProducts(),
          getProductCountByCategory(),
          getRecentOrders(5),
          getOrderStats(),
        ]);
        setProductCount(products.length);
        setCategoryCount(catCount);
        setRecentOrders(orders);
        setOrderStats(stats);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-2 border-rose-gold/30 border-t-rose-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-muted">Welcome back! Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Products"
          value={productCount.toString()}
          icon={<BoxIcon size={24} />}
          change={`${productCount} in catalog`}
          trend="up"
        />
        <StatsCard
          title="Total Orders"
          value={orderStats.totalOrders.toString()}
          icon={<ShoppingBagIcon size={24} />}
          change={`${orderStats.pending} pending`}
          trend="up"
        />
        <StatsCard
          title="Revenue"
          value={formatPrice(orderStats.totalRevenue)}
          icon={<DollarIcon size={24} />}
          change={`${orderStats.delivered} delivered`}
          trend="up"
        />
        <StatsCard
          title="Processing"
          value={orderStats.processing.toString()}
          icon={<AlertIcon size={24} />}
          change="Orders need attention"
        />
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <div className="py-8 text-center text-text-muted">
              No orders yet. Orders will appear here once customers start placing them.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Order</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden sm:table-cell">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Status</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-4">
                        <span className="text-sm text-text-primary font-medium">
                          {order.orderNumber}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-text-primary">{order.customer.name}</p>
                          <p className="text-xs text-text-muted hidden sm:block">{order.customer.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <span className="text-sm text-text-secondary">
                          {formatOrderDate(order.createdAt)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-text-primary font-medium">
                          {formatPrice(order.total)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Order Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Pending</span>
                <Badge className="bg-yellow-500/20 text-yellow-500">{orderStats.pending}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Processing</span>
                <Badge className="bg-blue-500/20 text-blue-500">{orderStats.processing}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Shipped</span>
                <Badge className="bg-purple-500/20 text-purple-500">{orderStats.shipped}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Delivered</span>
                <Badge className="bg-green-500/20 text-green-500">{orderStats.delivered}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Cancelled</span>
                <Badge className="bg-red-500/20 text-red-500">{orderStats.cancelled}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Products by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Watches</span>
                <Badge>{categoryCount.watches || 0}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Glasses</span>
                <Badge>{categoryCount.glasses || 0}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Belts</span>
                <Badge>{categoryCount.belts || 0}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}