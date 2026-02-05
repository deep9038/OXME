"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, Input, OXMELogo } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Redirect to account
    router.push("/account");
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black flex items-center">
        <Container size="sm" className="py-16">
          <div className="max-w-md mx-auto">
            {/* Logo */}
            <div className="text-center mb-8">
              <OXMELogo size={32} className="mx-auto text-text-primary mb-6" />
              <h1 className="heading-lg text-text-primary mb-2">Welcome Back</h1>
              <p className="text-text-secondary">
                Sign in to access your account
              </p>
            </div>

            {/* Demo Notice */}
            <div className="p-4 rounded-lg bg-rose-gold/10 border border-rose-gold/20 mb-8">
              <p className="text-sm text-rose-gold text-center">
                This is a demo login. Enter any email and password to continue.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />

              <div>
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
                <div className="mt-2 text-right">
                  <Link
                    href="#"
                    className="text-sm text-text-muted hover:text-rose-gold transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                isLoading={isLoading}
              >
                Sign In
              </Button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-sm text-text-muted">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Register Link */}
            <p className="text-center text-text-secondary">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="text-rose-gold hover:text-glow-gold font-medium"
              >
                Create one
              </Link>
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
