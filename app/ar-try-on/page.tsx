"use client";

import { useState } from "react";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, Input, ArrowRightIcon, MailIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function ARTryOnPage() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/20 via-transparent to-transparent" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3) 0%, transparent 50%)",
              }}
            />
          </div>

          <Container className="relative">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-gold/10 border border-rose-gold/20 mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-gold opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-gold" />
                </span>
                <span className="text-sm font-medium text-rose-gold">
                  Coming Soon
                </span>
              </div>

              {/* Heading */}
              <h1 className="heading-hero text-text-primary mb-6">
                AR
                <span className="block text-gold-gradient">Try-On</span>
              </h1>

              <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
                Experience our collection like never before. Try on glasses
                virtually using augmented reality, right from your browser.
              </p>

              {/* Preview Mockup */}
              <div
                className={cn(
                  "relative max-w-md mx-auto aspect-[3/4] rounded-2xl overflow-hidden mb-12",
                  "bg-gradient-to-br from-surface-card to-black",
                  "border border-white/[0.06]"
                )}
              >
                {/* Face outline placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Face silhouette */}
                    <div className="w-40 h-52 rounded-[50%_50%_45%_45%] border-2 border-white/10" />

                    {/* Glasses overlay */}
                    <div className="absolute top-16 left-1/2 -translate-x-1/2">
                      <div className="flex gap-4">
                        <div className="w-14 h-8 rounded-lg border-2 border-rose-gold/50 bg-rose-gold/10" />
                        <div className="w-14 h-8 rounded-lg border-2 border-rose-gold/50 bg-rose-gold/10" />
                      </div>
                    </div>

                    {/* Scanning effect */}
                    <div className="absolute -inset-8 border-2 border-rose-gold/30 rounded-3xl animate-pulse" />
                  </div>
                </div>

                {/* UI Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Aviator Classic
                    </span>
                    <span className="text-sm text-rose-gold">Try Another →</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Features */}
        <section className="py-16 bg-surface-elevated">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "No App Required",
                  description:
                    "Use AR try-on directly in your browser. No downloads needed.",
                },
                {
                  title: "Real-Time Rendering",
                  description:
                    "See how glasses look on your face in real-time with accurate sizing.",
                },
                {
                  title: "All Eyewear Styles",
                  description:
                    "Try our complete eyewear collection virtually before you buy.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className={cn(
                    "p-6 rounded-xl text-center",
                    "bg-surface-card border border-white/[0.06]"
                  )}
                >
                  <h3 className="heading-md text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Newsletter */}
        <section className="py-20 md:py-32">
          <Container size="sm" className="text-center">
            <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-rose-gold/10 flex items-center justify-center">
              <MailIcon size={28} className="text-rose-gold" />
            </div>

            <h2 className="heading-lg text-text-primary mb-4">
              Be the First to Know
            </h2>
            <p className="text-text-secondary mb-8">
              Sign up to get notified when AR Try-On launches. Early subscribers
              get exclusive access.
            </p>

            {isSubscribed ? (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <h3 className="font-medium text-emerald-400 mb-2">
                  You&apos;re on the list!
                </h3>
                <p className="text-text-secondary text-sm">
                  We&apos;ll notify you as soon as AR Try-On is available.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <div className="flex-1">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="gap-2">
                  Notify Me
                  <ArrowRightIcon size={16} />
                </Button>
              </form>
            )}

            <p className="mt-6 text-xs text-text-muted">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </Container>
        </section>

        {/* Browse Collection CTA */}
        <section className="py-16 bg-surface-elevated">
          <Container size="md" className="text-center">
            <h2 className="heading-md text-text-primary mb-4">
              Can&apos;t Wait?
            </h2>
            <p className="text-text-secondary mb-6">
              Browse our complete eyewear collection with detailed photos and 360°
              views.
            </p>
            <Button variant="secondary" className="gap-2">
              <a href="/collections/glasses">Browse Glasses Collection</a>
              <ArrowRightIcon size={16} />
            </Button>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
