"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn, formatPrice } from "@/lib/utils";
import { Navbar } from "@/components/layout";
import { Container, Button, Input, CheckIcon } from "@/components/ui";
import { useCart } from "@/lib/hooks";

type Step = "shipping" | "payment" | "review";

const steps: { id: Step; label: string }[] = [
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useCart();
  const [currentStep, setCurrentStep] = useState<Step>("shipping");
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep("payment");
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep("review");
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Clear cart and redirect to success
    cart.clearCart();
    router.push("/checkout/success");
  };

  if (cart.items.length === 0 && currentStep !== "review") {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="heading-lg text-text-primary mb-4">Cart is empty</h1>
            <p className="text-text-secondary mb-8">
              Add some items before checking out.
            </p>
            <Link href="/collections/watches">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-black">
        <Container size="md" className="py-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
                    index < currentStepIndex
                      ? "bg-rose-gold border-rose-gold text-black"
                      : index === currentStepIndex
                      ? "border-rose-gold text-rose-gold"
                      : "border-white/20 text-text-muted"
                  )}
                >
                  {index < currentStepIndex ? (
                    <CheckIcon size={20} />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <span
                  className={cn(
                    "ml-3 text-sm font-medium transition-colors",
                    index <= currentStepIndex
                      ? "text-text-primary"
                      : "text-text-muted"
                  )}
                >
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-12 md:w-24 h-px mx-4 transition-colors",
                      index < currentStepIndex ? "bg-rose-gold" : "bg-white/10"
                    )}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              {/* Shipping Step */}
              {currentStep === "shipping" && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <h2 className="heading-lg text-text-primary mb-6">
                    Shipping Information
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={shippingData.firstName}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, firstName: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="Last Name"
                      value={shippingData.lastName}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, lastName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Email"
                      type="email"
                      value={shippingData.email}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, email: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      value={shippingData.phone}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Input
                    label="Address"
                    value={shippingData.address}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, address: e.target.value })
                    }
                    required
                  />

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Input
                      label="City"
                      value={shippingData.city}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, city: e.target.value })
                      }
                      required
                      className="col-span-2"
                    />
                    <Input
                      label="State"
                      value={shippingData.state}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, state: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="ZIP Code"
                      value={shippingData.zip}
                      onChange={(e) =>
                        setShippingData({ ...shippingData, zip: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Continue to Payment
                  </Button>
                </form>
              )}

              {/* Payment Step */}
              {currentStep === "payment" && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <h2 className="heading-lg text-text-primary mb-6">
                    Payment Information
                  </h2>

                  <div className="p-4 rounded-lg bg-rose-gold/10 border border-rose-gold/20 mb-6">
                    <p className="text-sm text-rose-gold">
                      This is a demo checkout. No real payment will be processed.
                    </p>
                  </div>

                  <Input
                    label="Card Number"
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, cardNumber: e.target.value })
                    }
                    required
                  />

                  <Input
                    label="Name on Card"
                    value={paymentData.cardName}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, cardName: e.target.value })
                    }
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date"
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      onChange={(e) =>
                        setPaymentData({ ...paymentData, expiry: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="CVV"
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={(e) =>
                        setPaymentData({ ...paymentData, cvv: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="secondary"
                      size="lg"
                      onClick={() => setCurrentStep("shipping")}
                    >
                      Back
                    </Button>
                    <Button type="submit" size="lg" className="flex-1">
                      Review Order
                    </Button>
                  </div>
                </form>
              )}

              {/* Review Step */}
              {currentStep === "review" && (
                <div className="space-y-6">
                  <h2 className="heading-lg text-text-primary mb-6">
                    Review Your Order
                  </h2>

                  {/* Shipping Summary */}
                  <div className="p-6 rounded-xl bg-surface-card border border-white/[0.06]">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-text-primary">
                        Shipping Address
                      </h3>
                      <button
                        onClick={() => setCurrentStep("shipping")}
                        className="text-sm text-rose-gold hover:text-glow-gold"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-text-secondary">
                      {shippingData.firstName} {shippingData.lastName}
                      <br />
                      {shippingData.address}
                      <br />
                      {shippingData.city}, {shippingData.state} {shippingData.zip}
                      <br />
                      {shippingData.email}
                    </p>
                  </div>

                  {/* Payment Summary */}
                  <div className="p-6 rounded-xl bg-surface-card border border-white/[0.06]">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium text-text-primary">
                        Payment Method
                      </h3>
                      <button
                        onClick={() => setCurrentStep("payment")}
                        className="text-sm text-rose-gold hover:text-glow-gold"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-text-secondary">
                      Card ending in {paymentData.cardNumber.slice(-4) || "****"}
                    </p>
                  </div>

                  {/* Items Summary */}
                  <div className="p-6 rounded-xl bg-surface-card border border-white/[0.06]">
                    <h3 className="font-medium text-text-primary mb-4">
                      Order Items ({cart.items.length})
                    </h3>
                    <div className="space-y-4">
                      {cart.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between"
                        >
                          <div>
                            <span className="text-text-primary">
                              {item.product.name}
                            </span>
                            <span className="text-text-muted ml-2">
                              x{item.quantity}
                            </span>
                          </div>
                          <span className="text-text-primary">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setCurrentStep("payment")}
                    >
                      Back
                    </Button>
                    <Button
                      size="lg"
                      className="flex-1"
                      onClick={handlePlaceOrder}
                      isLoading={isProcessing}
                    >
                      {isProcessing ? "Processing..." : "Place Order"}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 bg-surface-card rounded-xl border border-white/[0.06] p-6">
                <h3 className="heading-md text-text-primary mb-6">
                  Order Summary
                </h3>

                {/* Items */}
                <div className="space-y-4 mb-6 pb-6 border-b border-white/[0.06]">
                  {cart.items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-lg flex-shrink-0",
                          "bg-gradient-to-br",
                          item.product.category === "watches" &&
                            "from-rose-gold/20 to-black",
                          item.product.category === "glasses" &&
                            "from-silver/20 to-black",
                          item.product.category === "belts" &&
                            "from-warm-gold/20 to-black"
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-primary truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm text-text-primary">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Subtotal</span>
                    <span className="text-text-primary">
                      {formatPrice(cart.getSubtotal())}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Shipping</span>
                    <span className="text-text-primary">
                      {cart.getShipping() === 0
                        ? "Free"
                        : formatPrice(cart.getShipping())}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Tax</span>
                    <span className="text-text-primary">
                      {formatPrice(cart.getTax())}
                    </span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-white/[0.06]">
                    <span className="font-medium text-text-primary">Total</span>
                    <span className="text-xl font-bold text-rose-gold">
                      {formatPrice(cart.getTotal())}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
