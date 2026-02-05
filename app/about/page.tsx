import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, ArrowRightIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

const values = [
  {
    title: "Craftsmanship",
    description:
      "Every piece is meticulously crafted by skilled artisans using time-honored techniques passed down through generations.",
  },
  {
    title: "Quality Materials",
    description:
      "We source only the finest materials—Italian leather, Swiss movements, Japanese titanium—to ensure lasting elegance.",
  },
  {
    title: "Timeless Design",
    description:
      "Our designs transcend trends, creating pieces that remain relevant and sophisticated for years to come.",
  },
  {
    title: "Sustainability",
    description:
      "We are committed to ethical sourcing and sustainable practices, ensuring our impact on the planet is minimal.",
  },
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50K+", label: "Happy Customers" },
  { value: "100+", label: "Master Craftsmen" },
  { value: "30+", label: "Countries Served" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/10 via-transparent to-transparent" />
          <Container className="relative">
            <div className="max-w-3xl">
              <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
                About OXME
              </span>
              <h1 className="heading-hero text-text-primary mb-6">
                Redefining
                <span className="block text-gold-gradient">Luxury</span>
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed">
                Founded on the principle that true luxury lies in exceptional
                craftsmanship and timeless design, OXME has been creating premium
                accessories for discerning individuals since 2009.
              </p>
            </div>
          </Container>
        </section>

        {/* Stats */}
        <section className="py-16 border-y border-white/[0.06]">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gold-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-text-muted text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Story Section */}
        <section className="py-20 md:py-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
                  Our Story
                </span>
                <h2 className="heading-xl text-text-primary mb-6">
                  A Legacy of Excellence
                </h2>
                <div className="space-y-4 text-text-secondary">
                  <p>
                    What began as a small workshop in Milan has grown into a
                    globally recognized brand, yet we remain true to our roots.
                    Every watch, every pair of glasses, every belt that bears the
                    OXME name is a testament to our unwavering commitment to
                    quality.
                  </p>
                  <p>
                    Our journey started with a simple belief: that everyone
                    deserves access to beautifully crafted accessories that stand
                    the test of time. This belief continues to guide everything we
                    do.
                  </p>
                  <p>
                    Today, we partner with master craftsmen around the world,
                    combining traditional techniques with modern innovation to
                    create pieces that are both timeless and contemporary.
                  </p>
                </div>
                <Link href="/brand-story" className="inline-block mt-8">
                  <Button variant="secondary" className="gap-2">
                    Read Our Full Story
                    <ArrowRightIcon size={16} />
                  </Button>
                </Link>
              </div>

              <div className="relative aspect-[4/5]">
                <div
                  className={cn(
                    "absolute inset-0 rounded-2xl overflow-hidden",
                    "bg-gradient-to-br from-rose-gold/20 via-surface-card to-black",
                    "border border-white/[0.06]"
                  )}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl font-display font-bold text-white/5">
                      OXME
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Values */}
        <section className="py-20 md:py-32 bg-surface-elevated">
          <Container>
            <div className="text-center mb-16">
              <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
                Our Values
              </span>
              <h2 className="heading-xl text-text-primary">
                What We Stand For
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={cn(
                    "p-8 rounded-xl",
                    "bg-surface-card border border-white/[0.06]",
                    "hover:border-rose-gold/30 transition-colors duration-300"
                  )}
                >
                  <div className="w-12 h-12 rounded-lg bg-rose-gold/10 flex items-center justify-center mb-6">
                    <span className="text-xl font-bold text-rose-gold">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="heading-md text-text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-text-secondary">{value.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32">
          <Container size="md" className="text-center">
            <h2 className="heading-xl text-text-primary mb-6">
              Experience the Difference
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Discover our collection of premium watches, glasses, and belts,
              each piece crafted with passion and precision.
            </p>
            <Link href="/collections/watches">
              <Button size="lg" className="gap-2">
                Explore Collection
                <ArrowRightIcon size={18} />
              </Button>
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
