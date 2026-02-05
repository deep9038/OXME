import { Navbar, Footer } from "@/components/layout";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

const policies = [
  {
    id: "shipping",
    title: "Shipping Policy",
    content: [
      {
        subtitle: "Domestic Shipping",
        text: "We offer free standard shipping on all orders over $500. Standard shipping takes 5-7 business days. Express shipping is available for $25 and delivers within 2-3 business days.",
      },
      {
        subtitle: "International Shipping",
        text: "We ship to over 30 countries worldwide. International shipping rates are calculated at checkout based on destination and weight. Delivery typically takes 7-14 business days. Import duties and taxes are the responsibility of the customer.",
      },
      {
        subtitle: "Order Processing",
        text: "Orders are processed within 1-2 business days. Custom engraved items require an additional 3-5 business days for processing.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns & Exchanges",
    content: [
      {
        subtitle: "Return Policy",
        text: "We accept returns within 30 days of delivery for unworn items in their original packaging. Items must be in the same condition as received with all tags attached.",
      },
      {
        subtitle: "Non-Returnable Items",
        text: "Custom engraved items are final sale and cannot be returned or exchanged. Sale items marked as final sale are also non-returnable.",
      },
      {
        subtitle: "How to Return",
        text: "To initiate a return, contact our support team at support@oxme.com with your order number. We will provide a prepaid return label. Once we receive and inspect your return, a refund will be processed within 5-7 business days.",
      },
      {
        subtitle: "Exchanges",
        text: "For exchanges, please return the original item and place a new order. This ensures you receive your new item as quickly as possible.",
      },
    ],
  },
  {
    id: "warranty",
    title: "Warranty",
    content: [
      {
        subtitle: "Coverage",
        text: "All OXME products come with a 2-year warranty against manufacturing defects. This covers mechanical failures, material defects, and craftsmanship issues under normal use.",
      },
      {
        subtitle: "What's Not Covered",
        text: "Normal wear and tear, scratches, damage from accidents or misuse, water damage beyond the stated water resistance, and damage from unauthorized repairs are not covered.",
      },
      {
        subtitle: "Making a Claim",
        text: "To make a warranty claim, contact support@oxme.com with your order number and photos of the issue. Our team will assess the claim and provide repair or replacement options.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    content: [
      {
        subtitle: "Information We Collect",
        text: "We collect information you provide when creating an account, placing orders, or contacting support. This includes name, email, shipping address, and payment information.",
      },
      {
        subtitle: "How We Use Your Information",
        text: "Your information is used to process orders, provide customer support, and send relevant communications. We do not sell your personal information to third parties.",
      },
      {
        subtitle: "Data Security",
        text: "We use industry-standard encryption and security measures to protect your personal information. Payment processing is handled by PCI-compliant partners.",
      },
      {
        subtitle: "Your Rights",
        text: "You may request access to, correction of, or deletion of your personal data at any time by contacting privacy@oxme.com.",
      },
    ],
  },
  {
    id: "terms",
    title: "Terms of Service",
    content: [
      {
        subtitle: "Agreement",
        text: "By using the OXME website and making purchases, you agree to these terms of service. Please read them carefully before using our services.",
      },
      {
        subtitle: "Account Responsibility",
        text: "You are responsible for maintaining the security of your account and all activities that occur under your account.",
      },
      {
        subtitle: "Product Information",
        text: "We strive to display products accurately, but colors may vary slightly due to monitor settings. Product specifications are subject to change without notice.",
      },
      {
        subtitle: "Limitation of Liability",
        text: "OXME shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.",
      },
    ],
  },
];

export default function PoliciesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/10 via-transparent to-transparent" />
          <Container className="relative text-center">
            <h1 className="heading-xl text-text-primary mb-4">
              Policies & Terms
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Everything you need to know about shopping with OXME.
            </p>
          </Container>
        </section>

        {/* Navigation */}
        <section className="border-b border-white/[0.06] sticky top-16 bg-black/80 backdrop-blur-xl z-10">
          <Container>
            <nav className="flex gap-8 overflow-x-auto py-4">
              {policies.map((policy) => (
                <a
                  key={policy.id}
                  href={`#${policy.id}`}
                  className="text-sm text-text-muted hover:text-text-primary whitespace-nowrap transition-colors"
                >
                  {policy.title}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        {/* Content */}
        <Container className="py-12 md:py-20">
          <div className="max-w-3xl mx-auto space-y-16">
            {policies.map((policy) => (
              <section key={policy.id} id={policy.id} className="scroll-mt-32">
                <h2 className="heading-lg text-text-primary mb-8 pb-4 border-b border-white/[0.06]">
                  {policy.title}
                </h2>
                <div className="space-y-8">
                  {policy.content.map((item, index) => (
                    <div key={index}>
                      <h3 className="heading-sm text-rose-gold mb-3">
                        {item.subtitle}
                      </h3>
                      <p className="text-text-secondary leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Last Updated */}
          <p className="text-center text-text-muted text-sm mt-16">
            Last updated: January 2024
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
