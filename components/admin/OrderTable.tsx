"use client";

import { formatPrice } from "@/lib/utils";
import { Button, EyeIcon } from "@/components/ui";
import type { Order } from "@/lib/services/orderService";

interface OrderTableProps {
  orders: Order[];
  onViewDetails?: (order: Order) => void;
  onStatusChange?: (orderId: string, status: Order["status"]) => void;
}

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

export function OrderTable({ orders, onViewDetails, onStatusChange }: OrderTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
              Order
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
              Customer
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden sm:table-cell">
              Date
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden md:table-cell">
              Items
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
              Status
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">
              Total
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-white/5 hover:bg-white/5"
            >
              <td className="py-3 px-4">
                <span className="text-sm text-text-primary font-medium">
                  {order.orderNumber}
                </span>
              </td>
              <td className="py-3 px-4">
                <div>
                  <p className="text-sm text-text-primary">
                    {order.customer.name}
                  </p>
                  <p className="text-xs text-text-muted hidden sm:block">
                    {order.customer.email}
                  </p>
                </div>
              </td>
              <td className="py-3 px-4 hidden sm:table-cell">
                <span className="text-sm text-text-secondary">
                  {formatOrderDate(order.createdAt)}
                </span>
              </td>
              <td className="py-3 px-4 hidden md:table-cell">
                <span className="text-sm text-text-secondary">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              </td>
              <td className="py-3 px-4">
                {onStatusChange ? (
                  <select
                    value={order.status}
                    onChange={(e) =>
                      onStatusChange(order.id, e.target.value as Order["status"])
                    }
                    className={`px-2 py-1 rounded-full text-xs font-medium capitalize border-0 cursor-pointer ${
                      statusColors[order.status]
                    }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                ) : (
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-medium capitalize ${
                      statusColors[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                )}
              </td>
              <td className="py-3 px-4 text-right">
                <span className="text-sm text-text-primary font-medium">
                  {formatPrice(order.total)}
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2"
                  onClick={() => onViewDetails?.(order)}
                >
                  <EyeIcon size={16} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="py-12 text-center text-text-muted">No orders found</div>
      )}
    </div>
  );
}