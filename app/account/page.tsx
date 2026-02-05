"use client";

import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, UserIcon, HeartIcon, ShoppingBagIcon, ArrowRightIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

// Mock user data
const mockUser = {
  name: "John Doe",
  email: "john@example.com",
  memberSince: "January 2024",
};

const accountLinks = [
  {
    href: "/account/orders",
    icon: ShoppingBagIcon,
    title: "Order History",
    description: "View and track your orders",
  },
  {
    href: "/account/wishlist",
    icon: HeartIcon,
    title: "Wishlist",
    description: "Your saved items",
  },
];

export default function AccountPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container className="py-8">
          <h1 className="heading-xl text-text-primary mb-8">My Account</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Section */}
            <div className="lg:col-span-1">
              <div className="bg-surface-card rounded-xl border border-white/[0.06] p-6">
                {/* Avatar */}
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-rose-gold/10 border-2 border-rose-gold/30 flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-rose-gold">
                    {mockUser.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>

                <div className="text-center mb-6">
                  <h2 className="heading-md text-text-primary">{mockUser.name}</h2>
                  <p className="text-text-muted text-sm">{mockUser.email}</p>
                  <p className="text-text-muted text-xs mt-2">
                    Member since {mockUser.memberSince}
                  </p>
                </div>

                <div className="space-y-2">
                  <Button variant="secondary" className="w-full">
                    Edit Profile
                  </Button>
                  <Button variant="ghost" className="w-full text-text-muted">
                    Sign Out
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {accountLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <div
                      className={cn(
                        "p-6 rounded-xl bg-surface-card border border-white/[0.06]",
                        "hover:border-rose-gold/30 hover:bg-surface-elevated",
                        "transition-all duration-300 group"
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-rose-gold/10 flex items-center justify-center">
                          <link.icon size={24} className="text-rose-gold" />
                        </div>
                        <ArrowRightIcon
                          size={18}
                          className="text-text-muted group-hover:text-rose-gold group-hover:translate-x-1 transition-all"
                        />
                      </div>
                      <h3 className="font-medium text-text-primary mb-1">
                        {link.title}
                      </h3>
                      <p className="text-sm text-text-muted">{link.description}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Recent Orders Preview */}
              <div className="bg-surface-card rounded-xl border border-white/[0.06] p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="heading-md text-text-primary">Recent Orders</h3>
                  <Link
                    href="/account/orders"
                    className="text-sm text-rose-gold hover:text-glow-gold"
                  >
                    View All
                  </Link>
                </div>

                {/* Mock order */}
                <div className="p-4 rounded-lg bg-surface-elevated border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">
                      Order #OXME-ABC123
                    </span>
                    <span className="text-sm px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                      Delivered
                    </span>
                  </div>
                  <p className="text-sm text-text-muted">
                    Chronograph Rose Gold · January 15, 2024
                  </p>
                </div>

                <p className="text-center text-text-muted text-sm mt-6">
                  This is a demo account. No real orders exist.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
