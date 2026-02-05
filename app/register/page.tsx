"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, Input, OXMELogo } from "@/components/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);

    // Simulate registration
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
              <h1 className="heading-lg text-text-primary mb-2">
                Create Account
              </h1>
              <p className="text-text-secondary">
                Join the OXME experience
              </p>
            </div>

            {/* Demo Notice */}
            <div className="p-4 rounded-lg bg-rose-gold/10 border border-rose-gold/20 mb-8">
              <p className="text-sm text-rose-gold text-center">
                This is a demo registration. No account will be created.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  required
                />
                <Input
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  required
                />
              </div>

              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
                required
              />

              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="••••••••"
                hint="Minimum 8 characters"
                required
              />

              <Input
                label="Confirm Password"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder="••••••••"
                error={error}
                required
              />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                isLoading={isLoading}
              >
                Create Account
              </Button>
            </form>

            {/* Terms */}
            <p className="mt-6 text-xs text-text-muted text-center">
              By creating an account, you agree to our{" "}
              <Link href="/policies#terms" className="underline hover:text-text-secondary">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/policies#privacy" className="underline hover:text-text-secondary">
                Privacy Policy
              </Link>
              .
            </p>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-sm text-text-muted">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Login Link */}
            <p className="text-center text-text-secondary">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-rose-gold hover:text-glow-gold font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
