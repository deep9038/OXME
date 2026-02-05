"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  OXMELogo,
  InstagramIcon,
  TwitterIcon,
  FacebookIcon,
  MailIcon,
  ArrowRightIcon,
} from "@/components/ui";
import { useState } from "react";

const footerLinks = {
  shop: {
    title: "Shop",
    links: [
      { href: "/collections/watches", label: "Watches" },
      { href: "/collections/glasses", label: "Glasses" },
      { href: "/collections/belts", label: "Belts" },
      { href: "/collections", label: "All Collections" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/brand-story", label: "Brand Story" },
      { href: "/support", label: "Support" },
      { href: "/ar-try-on", label: "AR Try-On" },
    ],
  },
  help: {
    title: "Help",
    links: [
      { href: "/support", label: "FAQ" },
      { href: "/policies", label: "Shipping & Returns" },
      { href: "/policies#warranty", label: "Warranty" },
      { href: "/support#contact", label: "Contact Us" },
    ],
  },
};

const socialLinks = [
  { href: "https://instagram.com", icon: InstagramIcon, label: "Instagram" },
  { href: "https://twitter.com", icon: TwitterIcon, label: "Twitter" },
  { href: "https://facebook.com", icon: FacebookIcon, label: "Facebook" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <footer className="bg-surface-elevated border-t border-white/[0.06]">
      {/* Newsletter Section */}
      <div className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-md">
              <h3 className="heading-lg text-text-primary mb-2">
                Join the <span className="text-gold-gradient">OXME</span> World
              </h3>
              <p className="text-text-secondary">
                Subscribe for exclusive access to new collections, special offers,
                and styling tips.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <div className="relative flex-1 lg:w-80">
                <MailIcon
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className={cn(
                    "w-full h-12 pl-12 pr-4 rounded-lg",
                    "bg-surface-input border border-white/10",
                    "text-text-primary placeholder:text-text-muted",
                    "focus:outline-none focus:border-rose-gold/50",
                    "transition-all duration-300"
                  )}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitted}
                className={cn(
                  "h-12 px-6 rounded-lg font-medium",
                  "bg-rose-gold text-black",
                  "hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]",
                  "transition-all duration-300",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "flex items-center justify-center gap-2"
                )}
              >
                {isSubmitted ? (
                  "Subscribed!"
                ) : (
                  <>
                    Subscribe
                    <ArrowRightIcon size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <OXMELogo size={32} className="text-text-primary" />
            </Link>
            <p className="text-text-secondary max-w-sm mb-6">
              Premium accessories crafted for those who demand excellence.
              Watches, glasses, and belts that define sophistication.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "w-10 h-10 rounded-full",
                    "flex items-center justify-center",
                    "bg-white/5 border border-white/10",
                    "text-text-secondary hover:text-rose-gold",
                    "hover:border-rose-gold/30 hover:bg-rose-gold/5",
                    "transition-all duration-300"
                  )}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="heading-sm text-text-primary mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm text-text-secondary",
                        "hover:text-text-primary hover:pl-1",
                        "transition-all duration-300"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-muted">
              &copy; {new Date().getFullYear()} OXME. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/policies#privacy"
                className="text-sm text-text-muted hover:text-text-secondary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/policies#terms"
                className="text-sm text-text-muted hover:text-text-secondary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
