"use client";

import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, ChevronLeftIcon, ShoppingBagIcon } from "@/components/ui";
import { cn, formatPrice, formatDate } from "@/lib/utils";

// Mock orders
const mockOrders = [
  {
    id: "OXME-ABC123",
    date: "2024-01-15",
    status: "delivered",
    total: 2499,
    items: [{ name: "Chronograph Rose Gold", quantity: 1, price: 2499 }],
  },
  {
    id: "OXME-DEF456",
    date: "2024-01-10",
    status: "shipped",
    total: 838,
    items: [
      { name: "Aviator Classic", quantity: 1, price: 449 },
      { name: "Executive Leather", quantity: 1, price: 299 },
    ],
  },
  {
    id: "OXME-GHI789",
    date: "2024-01-05",
    status: "processing",
    total: 1899,
    items: [{ name: "Minimal Obsidian", quantity: 1, price: 1899 }],
  },
];

const statusColors = {
  processing: "bg-yellow-500/10 text-yellow-400",
  shipped: "bg-blue-500/10 text-blue-400",
  delivered: "bg-emerald-500/10 text-emerald-400",
};

export default function OrdersPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          {/* Back Link */}
          <Link
            href="/account"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-6"
          >
            <ChevronLeftIcon size={18} />
            Back to Account
          </Link>

          <h1 className="heading-xl text-text-primary mb-8">Order History</h1>

          {mockOrders.length === 0 ? (
            <div className="text-center py-16 bg-surface-card rounded-xl border border-white/[0.06]">
              <ShoppingBagIcon size={48} className="mx-auto text-text-muted mb-4" />
              <h2 className="heading-md text-text-primary mb-2">No orders yet</h2>
              <p className="text-text-secondary mb-6">
                Start shopping and your orders will appear here.
              </p>
              <Link href="/collections/watches">
                <Button>Start Shopping</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-surface-card rounded-xl border border-white/[0.06] p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 pb-4 border-b border-white/[0.06]">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-medium text-text-primary">
                          Order #{order.id}
                        </span>
                        <span
                          className={cn(
                            "text-xs px-2 py-0.5 rounded capitalize",
                            statusColors[order.status as keyof typeof statusColors]
                          )}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-text-muted">
                        Placed on {formatDate(order.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-rose-gold">
                        {formatPrice(order.total)}
                      </p>
                      <p className="text-xs text-text-muted">
                        {order.items.length} item{order.items.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-surface-elevated" />
                          <div>
                            <p className="text-text-primary">{item.name}</p>
                            <p className="text-xs text-text-muted">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="text-text-secondary">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 mt-6 pt-4 border-t border-white/[0.06]">
                    <Button variant="secondary" size="sm">
                      Track Order
                    </Button>
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="text-center text-text-muted text-sm mt-8">
            This is a demo page with mock order data.
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
