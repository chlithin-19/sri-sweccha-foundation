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
import { SITE_CONFIG } from "@/lib/constants";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  User,
  MessageSquare,
} from "lucide-react";

// Custom SVG social icons
const FbIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const TwIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const IgIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
);
const LiIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);
const YtIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);

const SOCIAL_LINKS = [
  { icon: FbIcon, href: SITE_CONFIG.social.facebook, label: "Facebook", color: "hover:bg-blue-600" },
  { icon: TwIcon, href: SITE_CONFIG.social.twitter, label: "Twitter", color: "hover:bg-sky-500" },
  { icon: IgIcon, href: SITE_CONFIG.social.instagram, label: "Instagram", color: "hover:bg-pink-600" },
  { icon: LiIcon, href: SITE_CONFIG.social.linkedin, label: "LinkedIn", color: "hover:bg-blue-700" },
  { icon: YtIcon, href: SITE_CONFIG.social.youtube, label: "YouTube", color: "hover:bg-red-600" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with us for any queries, partnerships, or support."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* ========================================
          CONTACT INFO CARDS
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <MapPin className="w-6 h-6" />,
                title: "Visit Us",
                content: SITE_CONFIG.address,
                action: null,
                color: "bg-primary-50 text-primary-500",
              },
              {
                icon: <Mail className="w-6 h-6" />,
                title: "Email Us",
                content: SITE_CONFIG.email,
                action: `mailto:${SITE_CONFIG.email}`,
                color: "bg-secondary-50 text-secondary-500",
              },
              {
                icon: <Phone className="w-6 h-6" />,
                title: "Call Us",
                content: SITE_CONFIG.phone,
                action: `tel:${SITE_CONFIG.phone}`,
                color: "bg-accent-50 text-accent-500",
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Working Hours",
                content: "Mon - Sat: 9:00 AM - 6:00 PM",
                action: null,
                color: "bg-primary-50 text-primary-500",
              },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="h-full text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <div
                    className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="font-bold font-heading mb-2">{item.title}</h3>
                  {item.action ? (
                    <a
                      href={item.action}
                      className="text-sm text-primary-600 hover:underline"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-sm text-text-secondary">{item.content}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          CONTACT FORM + MAP
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <SectionHeading
                title="Send Us a Message"
                subtitle="Fill out the form and our team will get back to you within 24 hours."
                center={false}
              />
              <ScrollReveal>
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-12 rounded-2xl bg-surface-elevated border border-primary-200 shadow-glow-primary"
                  >
                    <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-primary-500" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-text-secondary max-w-md mx-auto">
                      Thank you for reaching out. Our team will review your message
                      and get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="p-8 md:p-10 rounded-2xl bg-surface-elevated border border-border shadow-card"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">
                          Your Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder="Your name"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder="+91 xxxxx xxxxx"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">
                          Subject *
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input
                            type="text"
                            required
                            value={formData.subject}
                            onChange={(e) =>
                              setFormData({ ...formData, subject: e.target.value })
                            }
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder="How can we help?"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-semibold text-text-primary mb-2">
                        Your Message *
                      </label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                        placeholder="Write your message here..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary-500 text-white font-semibold text-lg hover:bg-primary-600 transition-all duration-300 hover:shadow-glow-primary group"
                    >
                      <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                      Send Message
                    </button>
                  </form>
                )}
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              {/* Map Placeholder */}
              <ScrollReveal>
                <div className="rounded-2xl overflow-hidden border border-border mb-8">
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                    <div className="text-center p-6">
                      <MapPin className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                      <p className="font-heading font-semibold text-primary-600 mb-1">
                        Google Maps
                      </p>
                      <p className="text-sm text-primary-500/70">
                        Map Placeholder
                      </p>
                      <p className="text-xs text-text-muted mt-2">
                        Hyderabad, Telangana, India
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Social Media */}
              <ScrollReveal delay={0.1}>
                <div className="p-8 rounded-2xl bg-surface-elevated border border-border">
                  <h3 className="font-bold font-heading text-lg mb-4">
                    Follow Us
                  </h3>
                  <p className="text-sm text-text-secondary mb-6">
                    Stay connected with us on social media for the latest updates, events, and impact stories.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center text-text-muted ${social.color} hover:text-white hover:border-transparent transition-all duration-300`}
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
