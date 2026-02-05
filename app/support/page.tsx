"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Navbar, Footer } from "@/components/layout";
import {
  Container,
  Button,
  Input,
  ChevronDownIcon,
  MailIcon,
} from "@/components/ui";

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all unworn items in their original packaging. Custom engraved items are final sale and cannot be returned. To initiate a return, please contact our support team.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 5-7 business days. Express shipping is available for 2-3 day delivery. Free shipping is available on orders over $500. International shipping times vary by location.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship to over 30 countries worldwide. International shipping rates and delivery times vary by destination. Import duties and taxes may apply and are the responsibility of the customer.",
  },
  {
    question: "What warranty do you offer?",
    answer:
      "All OXME products come with a 2-year warranty against manufacturing defects. This covers mechanical issues and material defects but does not cover normal wear and tear, damage from misuse, or unauthorized repairs.",
  },
  {
    question: "Can I customize my order?",
    answer:
      "Yes! Many of our products are available for custom engraving. Select the 'Customize' option on eligible product pages to add a personalized message. Custom orders take an additional 3-5 business days to process.",
  },
  {
    question: "How do I care for my OXME products?",
    answer:
      "For watches, avoid exposure to extreme temperatures and magnetic fields. Clean with a soft cloth. For leather products, use a leather conditioner periodically. For glasses, use the provided microfiber cloth and store in the case when not in use.",
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-gold/10 via-transparent to-transparent" />
          <Container className="relative text-center">
            <span className="inline-block text-rose-gold text-sm font-medium uppercase tracking-widest mb-4">
              Support
            </span>
            <h1 className="heading-xl text-text-primary mb-4">
              How Can We Help?
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Find answers to common questions or get in touch with our support
              team.
            </p>
          </Container>
        </section>

        {/* Quick Links */}
        <section className="py-12">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Shipping Info",
                  description: "Track orders and delivery times",
                  href: "/policies#shipping",
                },
                {
                  title: "Returns & Exchanges",
                  description: "Our 30-day return policy",
                  href: "/policies#returns",
                },
                {
                  title: "Warranty",
                  description: "2-year product warranty",
                  href: "/policies#warranty",
                },
              ].map((item) => (
                <Link key={item.title} href={item.href}>
                  <div
                    className={cn(
                      "p-6 rounded-xl",
                      "bg-surface-card border border-white/[0.06]",
                      "hover:border-rose-gold/30 transition-colors duration-300"
                    )}
                  >
                    <h3 className="font-medium text-text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-muted">{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-20">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className="heading-lg text-text-primary text-center mb-12">
                Frequently Asked Questions
              </h2>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={cn(
                      "rounded-xl border overflow-hidden transition-colors duration-200",
                      openFaq === index
                        ? "bg-surface-card border-rose-gold/30"
                        : "bg-surface-card/50 border-white/[0.06]"
                    )}
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="w-full flex items-center justify-between p-6 text-left"
                    >
                      <span className="font-medium text-text-primary pr-4">
                        {faq.question}
                      </span>
                      <ChevronDownIcon
                        size={20}
                        className={cn(
                          "flex-shrink-0 text-text-muted transition-transform duration-200",
                          openFaq === index && "rotate-180"
                        )}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-6">
                        <p className="text-text-secondary">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-12 md:py-20 bg-surface-elevated">
          <Container>
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-gold/10 flex items-center justify-center">
                  <MailIcon size={28} className="text-rose-gold" />
                </div>
                <h2 className="heading-lg text-text-primary mb-4">
                  Still Have Questions?
                </h2>
                <p className="text-text-secondary">
                  Send us a message and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                  <h3 className="heading-md text-emerald-400 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-text-secondary">
                    Thank you for contacting us. We&apos;ll respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Name"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Input
                    label="Subject"
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      rows={5}
                      required
                      className={cn(
                        "w-full rounded-lg bg-surface-input px-4 py-3",
                        "text-text-primary placeholder:text-text-muted",
                        "border border-white/10",
                        "focus:border-rose-gold/50 focus:outline-none",
                        "transition-colors duration-200"
                      )}
                      placeholder="How can we help you?"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
