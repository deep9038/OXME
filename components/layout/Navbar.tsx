"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  OXMELogo,
  SearchIcon,
  ShoppingBagIcon,
  UserIcon,
  HeartIcon,
  MenuIcon,
  CloseIcon,
} from "@/components/ui";

const navLinks = [
  { href: "/collections/watches", label: "Watches" },
  { href: "/collections/glasses", label: "Glasses" },
  { href: "/collections/belts", label: "Belts" },
  { href: "/about", label: "About" },
];

interface NavbarProps {
  cartItemCount?: number;
}

export function Navbar({ cartItemCount = 0 }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-500 ease-out",
          isScrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon size={24} />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center text-text-primary hover:text-rose-gold transition-colors duration-300"
            >
              <OXMELogo size={28} />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium tracking-wide uppercase",
                    "text-text-secondary hover:text-text-primary",
                    "transition-colors duration-300",
                    // Underline animation
                    "after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0",
                    "after:bg-rose-gold after:transition-all after:duration-300",
                    "hover:after:w-full"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={cn(
                  "p-2 rounded-lg transition-all duration-300",
                  "text-text-secondary hover:text-text-primary",
                  "hover:bg-white/5"
                )}
                aria-label="Search"
              >
                <SearchIcon size={20} />
              </button>

              {/* Wishlist */}
              <Link
                href="/account/wishlist"
                className={cn(
                  "hidden sm:flex p-2 rounded-lg transition-all duration-300",
                  "text-text-secondary hover:text-text-primary",
                  "hover:bg-white/5"
                )}
                aria-label="Wishlist"
              >
                <HeartIcon size={20} />
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className={cn(
                  "hidden sm:flex p-2 rounded-lg transition-all duration-300",
                  "text-text-secondary hover:text-text-primary",
                  "hover:bg-white/5"
                )}
                aria-label="Account"
              >
                <UserIcon size={20} />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className={cn(
                  "relative p-2 rounded-lg transition-all duration-300",
                  "text-text-secondary hover:text-text-primary",
                  "hover:bg-white/5"
                )}
                aria-label={`Cart with ${cartItemCount} items`}
              >
                <ShoppingBagIcon size={20} />
                {cartItemCount > 0 && (
                  <span
                    className={cn(
                      "absolute -top-0.5 -right-0.5",
                      "flex items-center justify-center",
                      "min-w-[18px] h-[18px] px-1",
                      "text-[10px] font-bold text-black",
                      "bg-rose-gold rounded-full",
                      "animate-fade-in"
                    )}
                  >
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Search Bar - Expandable */}
          <div
            className={cn(
              "overflow-hidden transition-all duration-500 ease-out",
              isSearchOpen ? "max-h-20 opacity-100 pb-4" : "max-h-0 opacity-0"
            )}
          >
            <div className="relative">
              <SearchIcon
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                placeholder="Search for watches, glasses, belts..."
                className={cn(
                  "w-full h-12 pl-12 pr-4 rounded-lg",
                  "bg-surface-input border border-white/10",
                  "text-text-primary placeholder:text-text-muted",
                  "focus:outline-none focus:border-rose-gold/50",
                  "transition-all duration-300"
                )}
              />
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          "transition-all duration-500",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={cn(
            "absolute top-0 left-0 bottom-0 w-full max-w-sm",
            "bg-surface-elevated border-r border-white/[0.06]",
            "transition-transform duration-500 ease-out",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
            <OXMELogo size={24} className="text-text-primary" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Close menu"
            >
              <CloseIcon size={24} />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="p-4">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  style={{
                    animationDelay: isMobileMenuOpen ? `${index * 50}ms` : "0ms",
                  }}
                  className={cn(
                    isMobileMenuOpen && "animate-fade-in"
                  )}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "block py-3 px-4 rounded-lg",
                      "text-lg font-medium text-text-primary",
                      "hover:bg-white/5 hover:text-rose-gold",
                      "transition-all duration-300"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="my-6 border-t border-white/[0.06]" />

            {/* Secondary Links */}
            <ul className="space-y-1">
              <li>
                <Link
                  href="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 py-3 px-4 rounded-lg",
                    "text-text-secondary hover:text-text-primary",
                    "hover:bg-white/5 transition-all duration-300"
                  )}
                >
                  <UserIcon size={20} />
                  <span>Account</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/account/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 py-3 px-4 rounded-lg",
                    "text-text-secondary hover:text-text-primary",
                    "hover:bg-white/5 transition-all duration-300"
                  )}
                >
                  <HeartIcon size={20} />
                  <span>Wishlist</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 py-3 px-4 rounded-lg",
                    "text-text-secondary hover:text-text-primary",
                    "hover:bg-white/5 transition-all duration-300"
                  )}
                >
                  <span>Support</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
