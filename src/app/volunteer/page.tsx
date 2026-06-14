"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import {
  ScrollReveal,
  StaggerReveal,
  SectionHeading,
  CTABanner,
  SmartImage,
} from "@/components/shared";
import { fadeInUp } from "@/lib/animations";
import { VOLUNTEER_BENEFITS, TESTIMONIALS } from "@/lib/constants";
import {
  Sparkles,
  Briefcase,
  Network,
  Award,
  TrendingUp,
  Calendar,
  Quote,
  CheckCircle2,
  Send,
  User,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

const BENEFIT_ICONS: Record<string, React.ReactNode> = {
  sparkles: <Sparkles className="w-7 h-7" />,
  briefcase: <Briefcase className="w-7 h-7" />,
  network: <Network className="w-7 h-7" />,
  award: <Award className="w-7 h-7" />,
  "trending-up": <TrendingUp className="w-7 h-7" />,
  calendar: <Calendar className="w-7 h-7" />,
};

const AREAS_OF_INTEREST = [
  "Education & Tutoring",
  "Healthcare & Medical",
  "Women Empowerment",
  "Environmental Conservation",
  "Community Development",
  "Disaster Relief",
  "Content & Social Media",
  "Fundraising",
  "Event Management",
  "Technology & IT",
];

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    areasOfInterest: [] as string[],
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      areasOfInterest: prev.areasOfInterest.includes(interest)
        ? prev.areasOfInterest.filter((i) => i !== interest)
        : [...prev.areasOfInterest, interest],
    }));
  };

  return (
    <>
      <PageHero
        title="Become a Volunteer"
        subtitle="Join a community of changemakers and make a real difference in people's lives."
        breadcrumbs={[{ label: "Volunteer" }]}
      />

      {/* ========================================
          WHY VOLUNTEER
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Why Volunteer With Us?"
            subtitle="Volunteering with Sri Sweccha Foundation is more than service — it's a life-changing experience."
          />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <p className="text-text-secondary leading-relaxed mb-6">
                  When you volunteer with Sri Sweccha Foundation, you become part of
                  a passionate community of individuals committed to creating
                  meaningful social change. Whether you contribute a few hours a week
                  or dedicate yourself full-time, your efforts directly impact the
                  lives of vulnerable communities across Telangana.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-text-secondary leading-relaxed mb-8">
                  From teaching children in rural schools to organizing health camps,
                  from planting trees to empowering women with digital skills — every
                  volunteer opportunity is designed to create real, lasting impact.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="flex flex-wrap gap-3">
                  {["500+ Active Volunteers", "6+ Districts", "Flexible Schedules", "Certificate Provided"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal>
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary-100 to-secondary-100 relative overflow-hidden">
                <SmartImage
                  src="/images/volunteer.jpg"
                  alt="Become a Volunteer"
                  fallbackClass="bg-gradient-to-br from-primary-100 to-secondary-100"
                  fallbackIcon={
                    <div className="text-center p-8">
                      <Heart className="w-16 h-16 text-primary-400 mx-auto mb-4" />
                      <p className="text-primary-600 font-heading font-semibold text-lg">
                        Join 500+ Volunteers
                      </p>
                      <p className="text-primary-500/70 text-sm mt-1">
                        Making a difference every day
                      </p>
                    </div>
                  }
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================
          BENEFITS
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Volunteer Benefits"
            subtitle="What you gain from giving your time and talent."
          />
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VOLUNTEER_BENEFITS.map((benefit, i) => (
              <motion.div key={benefit.title} variants={fadeInUp}>
                <div className="group h-full p-8 rounded-2xl bg-surface-elevated border border-border hover:border-primary-200 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300">
                    {BENEFIT_ICONS[benefit.icon]}
                  </div>
                  <h3 className="text-lg font-bold font-heading mb-2 text-text-primary">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          VOLUNTEER STORIES
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Volunteer Stories"
            subtitle="Hear from volunteers who have been part of our journey."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TESTIMONIALS.filter((t) => t.role.includes("Volunteer") || t.role.includes("Worker"))
              .concat(TESTIMONIALS.slice(0, 2))
              .slice(0, 2)
              .map((t) => (
                <motion.div key={t.id} variants={fadeInUp}>
                  <div className="p-8 rounded-2xl bg-surface-elevated border border-border">
                    <Quote className="w-8 h-8 text-primary-200 mb-4" />
                    <blockquote className="text-text-primary leading-relaxed mb-6 italic">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-primary-100 relative border border-primary-100">
                        <SmartImage
                          src={t.avatar}
                          alt={t.name}
                          fallbackClass="bg-gradient-to-br from-primary-400 to-secondary-400"
                          fallbackIcon={
                            <span className="text-white font-bold">
                              {t.name[0]}
                            </span>
                          }
                        />
                      </div>
                      <div>
                        <p className="font-semibold font-heading text-text-primary text-sm">
                          {t.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {t.role} · {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          REGISTRATION FORM
          ======================================== */}
      <section className="section-padding bg-surface-muted" id="register">
        <div className="container-custom">
          <SectionHeading
            title="Register as a Volunteer"
            subtitle="Fill out the form below and we'll get in touch with you about volunteer opportunities."
          />
          <div className="max-w-2xl mx-auto">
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
                    Thank You for Volunteering!
                  </h3>
                  <p className="text-text-secondary max-w-md mx-auto">
                    Your registration has been received. Our team will contact you
                    shortly with volunteer opportunities that match your interests.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 md:p-10 rounded-2xl bg-surface-elevated border border-border shadow-card"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                          placeholder="Your full name"
                        />
                      </div>
                    </div>

                    {/* Email */}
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

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                          placeholder="+91 xxxxx xxxxx"
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-sm font-semibold text-text-primary mb-2">
                        City *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) =>
                            setFormData({ ...formData, city: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                          placeholder="Your city"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Areas of Interest */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-text-primary mb-3">
                      Areas of Interest *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {AREAS_OF_INTEREST.map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            formData.areasOfInterest.includes(interest)
                              ? "bg-primary-500 text-white"
                              : "bg-surface border border-border text-text-secondary hover:border-primary-300 hover:text-primary-600"
                          }`}
                        >
                          {interest}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-8">
                    <label className="block text-sm font-semibold text-text-primary mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-text-primary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                      placeholder="Tell us about yourself and why you'd like to volunteer..."
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary-500 text-white font-semibold text-lg hover:bg-primary-600 transition-all duration-300 hover:shadow-glow-primary group"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    Submit Registration
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner
        title="Can't Volunteer? You Can Still Help!"
        subtitle="Your financial support enables us to sustain and expand our programs across communities."
        primaryAction="Donate Instead"
        primaryHref="/donate"
        variant="accent"
      />
    </>
  );
}
