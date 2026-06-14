"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import {
  ScrollReveal,
  StaggerReveal,
  SectionHeading,
} from "@/components/shared";
import { fadeInUp } from "@/lib/animations";
import { DONATION_TIERS } from "@/lib/constants";
import {
  Heart,
  Shield,
  CheckCircle2,
  CreditCard,
  QrCode,
  Building,
  ArrowRight,
  Sparkles,
  BookOpen,
  HeartPulse,
  Users,
} from "lucide-react";

const IMPACT_ICONS = [
  <Sparkles key="s" className="w-8 h-8" />,
  <BookOpen key="b" className="w-8 h-8" />,
  <Users key="u" className="w-8 h-8" />,
  <HeartPulse key="h" className="w-8 h-8" />,
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [activePayment, setActivePayment] = useState("upi");

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const displayAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  return (
    <>
      <PageHero
        title="Support Our Mission"
        subtitle="Your generosity empowers communities and transforms lives. Every contribution makes a real difference."
        breadcrumbs={[{ label: "Donate" }]}
      />

      {/* ========================================
          DONATION IMPACT
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Your Impact"
            subtitle="See how your donation directly transforms lives and strengthens communities."
          />
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DONATION_TIERS.map((tier, i) => (
              <motion.div key={tier.amount} variants={fadeInUp}>
                <div
                  className={`group h-full p-8 rounded-2xl border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 cursor-pointer ${
                    selectedAmount === tier.amount
                      ? "bg-primary-50 border-primary-300 shadow-glow-primary"
                      : "bg-surface-elevated border-border"
                  }`}
                  onClick={() => handleAmountSelect(tier.amount)}
                >
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all ${
                      selectedAmount === tier.amount
                        ? "gradient-primary text-white"
                        : "bg-primary-50 text-primary-500"
                    }`}
                  >
                    {IMPACT_ICONS[i]}
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold font-heading text-primary-600">
                      ₹{tier.amount.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-accent-600 mb-3">
                    {tier.label}
                  </p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {tier.impact}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          DONATE SECTION
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="p-8 md:p-10 rounded-2xl bg-surface-elevated border border-border shadow-card">
                <h2 className="text-2xl font-bold font-heading text-text-primary mb-2 text-center">
                  Make a Donation
                </h2>
                <p className="text-text-secondary text-center mb-8">
                  Choose an amount and payment method to proceed.
                </p>

                {/* Amount Selection */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-text-primary mb-3">
                    Select Amount
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {[500, 1000, 2500, 5000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountSelect(amount)}
                        className={`py-3 rounded-xl font-semibold text-lg transition-all duration-300 ${
                          selectedAmount === amount
                            ? "bg-primary-500 text-white shadow-glow-primary"
                            : "bg-surface border border-border text-text-secondary hover:border-primary-300"
                        }`}
                      >
                        ₹{amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-semibold">
                      ₹
                    </span>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => handleCustomAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                      placeholder="Enter custom amount"
                      min="100"
                    />
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-text-primary mb-3">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { id: "upi", label: "UPI", icon: <CreditCard className="w-5 h-5" /> },
                      { id: "qr", label: "QR Code", icon: <QrCode className="w-5 h-5" /> },
                      { id: "bank", label: "Bank Transfer", icon: <Building className="w-5 h-5" /> },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setActivePayment(method.id)}
                        className={`flex flex-col items-center gap-2 py-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                          activePayment === method.id
                            ? "bg-primary-50 border-2 border-primary-500 text-primary-600"
                            : "bg-surface border border-border text-text-secondary hover:border-primary-300"
                        }`}
                      >
                        {method.icon}
                        {method.label}
                      </button>
                    ))}
                  </div>

                  {/* Payment Details */}
                  <div className="p-6 rounded-xl bg-surface border border-border">
                    {activePayment === "upi" && (
                      <div className="text-center">
                        <p className="text-text-primary font-semibold mb-2">
                          UPI Payment
                        </p>
                        <div className="p-4 rounded-lg bg-primary-50 border border-primary-100 mb-3">
                          <p className="text-lg font-mono font-semibold text-primary-700">
                            srisweccha@upi
                          </p>
                          <p className="text-xs text-text-muted mt-1">
                            (Placeholder UPI ID)
                          </p>
                        </div>
                        <p className="text-sm text-text-secondary">
                          Use any UPI app (Google Pay, PhonePe, Paytm) to send your donation.
                        </p>
                      </div>
                    )}

                    {activePayment === "qr" && (
                      <div className="text-center">
                        <p className="text-text-primary font-semibold mb-4">
                          Scan QR Code
                        </p>
                        <div className="w-48 h-48 mx-auto rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center border border-border mb-3">
                          <div className="text-center">
                            <QrCode className="w-16 h-16 text-primary-400 mx-auto mb-2" />
                            <p className="text-xs text-text-muted">QR Placeholder</p>
                          </div>
                        </div>
                        <p className="text-sm text-text-secondary">
                          Scan with any UPI-enabled app to make your donation.
                        </p>
                      </div>
                    )}

                    {activePayment === "bank" && (
                      <div>
                        <p className="text-text-primary font-semibold mb-4 text-center">
                          Bank Transfer Details
                        </p>
                        <div className="space-y-3">
                          {[
                            ["Account Name", "Sri Sweccha Foundation"],
                            ["Account Number", "XXXX XXXX XXXX 1234"],
                            ["IFSC Code", "XXXX0000123"],
                            ["Bank Name", "State Bank of India"],
                            ["Branch", "Hyderabad Main Branch"],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="flex justify-between items-center py-2 border-b border-border last:border-0"
                            >
                              <span className="text-sm text-text-muted">{label}</span>
                              <span className="text-sm font-semibold text-text-primary">
                                {value}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-text-muted mt-4 text-center">
                          (Placeholder bank details — will be updated with actual details)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Donate Button */}
                <button className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-accent-500 text-white font-semibold text-lg hover:bg-accent-600 transition-all duration-300 hover:shadow-glow-accent group">
                  <Heart className="w-5 h-5" />
                  Donate ₹{displayAmount.toLocaleString() || "0"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================
          TRUST INDICATORS
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Your Trust Matters"
            subtitle="We are committed to transparency and accountability in every rupee we receive."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: <Shield className="w-7 h-7" />,
                title: "Registered NGO",
                description: "Registered under the Telangana Societies Registration Act, 2001. All donations are tracked and reported.",
              },
              {
                icon: <CheckCircle2 className="w-7 h-7" />,
                title: "Tax Exemption",
                description: "Donations to Sri Sweccha Foundation may be eligible for tax exemption under applicable sections.",
              },
              {
                icon: <Heart className="w-7 h-7" />,
                title: "100% Impact",
                description: "Every donation goes directly towards our programs and the communities we serve. Full transparency guaranteed.",
              },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center text-primary-500 mx-auto mb-5">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold font-heading mb-2">{item.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
