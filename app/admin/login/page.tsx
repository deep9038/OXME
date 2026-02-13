"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, OXMELogo } from "@/components/ui";
import { useAdmin } from "@/lib/hooks/useAdmin";
import { sendPasswordReset } from "@/lib/services/authService";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isAuthenticated, login } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push("/admin/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(email, password);

    if (result) {
      router.push("/admin/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setIsLoading(true);

    try {
      await sendPasswordReset(email);
      setSuccess("Password reset email sent! Check your inbox.");
    } catch {
      setError("Failed to send reset email. Please check the email address.");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <OXMELogo size={40} className="mx-auto text-text-primary mb-6" />
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            Admin Portal
          </h1>
          <p className="text-text-secondary">
            {showForgotPassword
              ? "Reset your password"
              : "Sign in to manage your store"}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 mb-6">
            <p className="text-sm text-red-400 text-center">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 mb-6">
            <p className="text-sm text-green-400 text-center">{success}</p>
          </div>
        )}

        {showForgotPassword ? (
          /* Forgot Password Form */
          <form onSubmit={handleForgotPassword} className="space-y-6">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Send Reset Link
            </Button>

            <button
              type="button"
              onClick={() => {
                setShowForgotPassword(false);
                setError("");
                setSuccess("");
              }}
              className="w-full text-center text-sm text-text-muted hover:text-rose-gold transition-colors"
            >
              Back to Sign In
            </button>
          </form>
        ) : (
          /* Login Form */
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              Sign In
            </Button>

            <button
              type="button"
              onClick={() => {
                setShowForgotPassword(true);
                setError("");
              }}
              className="w-full text-center text-sm text-text-muted hover:text-rose-gold transition-colors"
            >
              Forgot password?
            </button>
          </form>
        )}

        {/* Back Link */}
        <p className="mt-8 text-center text-text-muted text-sm">
          <a href="/" className="hover:text-rose-gold transition-colors">
            ← Back to store
          </a>
        </p>
      </div>
    </div>
  );
}