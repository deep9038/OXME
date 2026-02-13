"use client";

import { useState, useMemo, useEffect } from "react";
import {
  getAllOrders,
  getOrderStats,
  updateOrderStatus,
  type Order,
} from "@/lib/services/orderService";
import { formatPrice } from "@/lib/utils";
import { OrderTable } from "@/components/admin/OrderTable";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  SearchIcon,
  CloseIcon,
} from "@/components/ui";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  });

  // Fetch orders from Firestore
  useEffect(() => {
    async function fetchOrders() {
      try {
        const [ordersData, statsData] = await Promise.all([
          getAllOrders(),
          getOrderStats(),
        ]);
        setOrders(ordersData);
        setStats(statsData);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    let filtered = [...orders];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(query) ||
          order.customer.name.toLowerCase().includes(query) ||
          order.customer.email.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    return filtered;
  }, [orders, searchQuery, statusFilter]);

  const handleStatusChange = async (orderId: string, status: Order["status"]) => {
    try {
      await updateOrderStatus(orderId, status);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      );
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Failed to update order status.");
    }
  };

  function formatOrderDate(date: { toDate?: () => Date } | string): string {
    if (typeof date === "string") return new Date(date).toLocaleDateString();
    if (date && typeof date.toDate === "function") return date.toDate().toLocaleDateString();
    return "N/A";
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Orders</h1>
        <p className="text-text-muted">
          View and manage customer orders ({orders.length} total)
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-text-muted">Total Revenue</p>
          <p className="text-xl font-bold text-text-primary">
            {formatPrice(stats.totalRevenue)}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-muted">Pending</p>
          <p className="text-xl font-bold text-yellow-500">
            {stats.pending}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-muted">Shipped</p>
          <p className="text-xl font-bold text-purple-500">
            {stats.shipped}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-text-muted">Delivered</p>
          <p className="text-xl font-bold text-green-500">
            {stats.delivered}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<SearchIcon size={18} />}
              />
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full h-11 px-4 rounded-lg bg-surface-elevated border border-white/10 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-2 border-rose-gold/30 border-t-rose-gold rounded-full animate-spin" />
            </div>
          ) : (
            <OrderTable
              orders={filteredOrders}
              onViewDetails={setSelectedOrder}
              onStatusChange={handleStatusChange}
            />
          )}
        </CardContent>
      </Card>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Order Details</CardTitle>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-text-muted hover:text-text-primary"
              >
                <CloseIcon size={20} />
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-muted">Order Number</span>
                  <span className="text-text-primary font-medium">
                    {selectedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Date</span>
                  <span className="text-text-primary">
                    {formatOrderDate(selectedOrder.createdAt)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Status</span>
                  <span className="capitalize text-text-primary">
                    {selectedOrder.status}
                  </span>
                </div>
              </div>

              <hr className="border-white/10" />

              <div>
                <p className="text-sm font-medium text-text-primary mb-2">Customer</p>
                <p className="text-text-secondary">{selectedOrder.customer.name}</p>
                <p className="text-text-muted text-sm">{selectedOrder.customer.email}</p>
              </div>

              <hr className="border-white/10" />

              <div>
                <p className="text-sm font-medium text-text-primary mb-2">Items</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-text-secondary">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="text-text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="border-white/10" />

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Subtotal</span>
                  <span className="text-text-secondary">{formatPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Shipping</span>
                  <span className="text-text-secondary">{formatPrice(selectedOrder.shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Tax</span>
                  <span className="text-text-secondary">{formatPrice(selectedOrder.tax)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10">
                  <span className="font-medium text-text-primary">Total</span>
                  <span className="font-bold text-text-primary">
                    {formatPrice(selectedOrder.total)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}