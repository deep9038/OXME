import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { Container, Button, ArrowRightIcon } from "@/components/ui";
import { cn } from "@/lib/utils";

const timeline = [
  {
    year: "2009",
    title: "The Beginning",
    description:
      "OXME was founded in a small Milan workshop with a vision to create accessible luxury accessories.",
  },
  {
    year: "2012",
    title: "First Collection",
    description:
      "Launched our inaugural watch collection, featuring Swiss movements and Italian leather straps.",
  },
  {
    year: "2015",
    title: "Global Expansion",
    description:
      "Expanded into 15 countries and introduced our eyewear line, partnering with Japanese titanium specialists.",
  },
  {
    year: "2018",
    title: "Sustainability Pledge",
    description:
      "Committed to ethical sourcing and sustainable practices across our entire supply chain.",
  },
  {
    year: "2021",
    title: "Digital Innovation",
    description:
      "Launched AR try-on technology and 360° product viewing, bringing the showroom experience online.",
  },
  {
    year: "2024",
    title: "The Future",
    description:
      "Continuing to push boundaries with new materials, designs, and experiences for our global community.",
  },
];

export default function BrandStoryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/10 via-transparent to-transparent" />
          <Container className="relative text-center">
            <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
              Brand Story
            </span>
            <h1 className="heading-hero text-text-primary mb-6">
              A Journey of
              <span className="block text-gold-gradient">Excellence</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              From a small workshop in Milan to a globally recognized name in
              luxury accessories, discover the story behind OXME.
            </p>
          </Container>
        </section>

        {/* Opening Statement */}
        <section className="py-20">
          <Container size="md">
            <blockquote className="text-center">
              <p className="text-2xl md:text-3xl text-text-primary leading-relaxed italic mb-6">
                &ldquo;We believe that true luxury is not about exclusivity, but
                about exceptional quality accessible to all who appreciate fine
                craftsmanship.&rdquo;
              </p>
              <footer className="text-text-muted">
                — Marco Bellini, Founder
              </footer>
            </blockquote>
          </Container>
        </section>

        {/* Timeline */}
        <section className="py-20 md:py-32 bg-surface-elevated">
          <Container>
            <div className="text-center mb-16">
              <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
                Our Journey
              </span>
              <h2 className="heading-xl text-text-primary">
                Milestones Along the Way
              </h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose-gold via-rose-gold/50 to-transparent" />

              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={cn(
                    "relative pl-12 md:pl-0 mb-12 last:mb-0",
                    index % 2 === 0
                      ? "md:pr-[calc(50%+2rem)] md:text-right"
                      : "md:pl-[calc(50%+2rem)]"
                  )}
                >
                  {/* Dot */}
                  <div
                    className={cn(
                      "absolute top-0 w-8 h-8 rounded-full",
                      "bg-surface-card border-2 border-rose-gold",
                      "flex items-center justify-center",
                      "left-0 md:left-1/2 md:-translate-x-1/2"
                    )}
                  >
                    <div className="w-2 h-2 rounded-full bg-rose-gold" />
                  </div>

                  {/* Content */}
                  <div
                    className={cn(
                      "p-6 rounded-xl",
                      "bg-surface-card border border-white/[0.06]"
                    )}
                  >
                    <span className="text-rose-gold font-bold text-lg">
                      {item.year}
                    </span>
                    <h3 className="heading-md text-text-primary mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Philosophy */}
        <section className="py-20 md:py-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative aspect-square">
                <div
                  className={cn(
                    "absolute inset-0 rounded-2xl overflow-hidden",
                    "bg-gradient-to-br from-rose-gold/20 via-surface-card to-black",
                    "border border-white/[0.06]"
                  )}
                />
              </div>

              <div>
                <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
                  Our Philosophy
                </span>
                <h2 className="heading-xl text-text-primary mb-6">
                  Crafted for Those Who Demand Excellence
                </h2>
                <div className="space-y-4 text-text-secondary">
                  <p>
                    At OXME, we understand that the accessories you wear are more
                    than mere objects—they are expressions of your identity,
                    symbols of your achievements, and companions on your journey.
                  </p>
                  <p>
                    This is why we pour our heart and soul into every piece we
                    create. From the initial sketch to the final polish, each step
                    is guided by our commitment to perfection.
                  </p>
                  <p>
                    We work with the finest materials sourced from around the
                    world: Italian leather that grows more beautiful with age,
                    Swiss movements that keep perfect time, Japanese titanium that
                    combines strength with elegance.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32 bg-surface-elevated">
          <Container size="md" className="text-center">
            <h2 className="heading-xl text-text-primary mb-6">
              Be Part of Our Story
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of discerning individuals who have chosen OXME as
              their companion in excellence.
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
