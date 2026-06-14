"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Heart,
  Users,
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Trees,
  Building2,
  ShieldAlert,
  Quote,
  ChevronLeft,
  ChevronRight,
  HandHeart,
  Award,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import {
  ScrollReveal,
  StaggerReveal,
  HeroTextReveal,
  AnimatedCounter,
  SectionHeading,
  CTABanner,
  SmartImage,
} from "@/components/shared";
import { fadeInUp, fadeInLeft, fadeInRight, scaleIn } from "@/lib/animations";
import {
  IMPACT_STATS,
  FOCUS_AREAS,
  PROGRAMS,
  TESTIMONIALS,
  SUCCESS_STORIES,
  SITE_CONFIG,
  GALLERY_IMAGES,
} from "@/lib/constants";
import { useState } from "react";

const ICON_MAP: Record<string, React.ReactNode> = {
  "graduation-cap": <GraduationCap className="w-7 h-7" />,
  "heart-pulse": <HeartPulse className="w-7 h-7" />,
  users: <Users className="w-7 h-7" />,
  trees: <Trees className="w-7 h-7" />,
  "building-2": <Building2 className="w-7 h-7" />,
  "shield-alert": <ShieldAlert className="w-7 h-7" />,
};

const STAT_ICONS: Record<string, React.ReactNode> = {
  users: <Users className="w-8 h-8" />,
  "heart-handshake": <HandHeart className="w-8 h-8" />,
  award: <Award className="w-8 h-8" />,
  "map-pin": <MapPin className="w-8 h-8" />,
};

export default function HomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const nextTestimonial = () =>
    setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setTestimonialIndex(
      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );

  return (
    <>
      {/* ========================================
          HERO SECTION
          ======================================== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 gradient-hero" />

        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-[15%] w-72 h-72 rounded-full bg-white/5"
          />
          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-[10%] w-56 h-56 rounded-full bg-white/5"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 right-[30%] w-4 h-4 rounded-full bg-accent-400/40"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-1/3 left-[25%] w-3 h-3 rounded-full bg-secondary-400/30"
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-custom text-center px-4 pt-20">
          <HeroTextReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse-soft" />
              <span className="text-sm text-white/80 font-medium">
                Registered NGO under Telangana Societies Act
              </span>
            </div>
          </HeroTextReveal>

          <HeroTextReveal delay={0.3}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-[1.1] mb-6">
              Empowering Communities.
              <br />
              <span className="text-accent-400">Transforming Lives.</span>
            </h1>
          </HeroTextReveal>

          <HeroTextReveal delay={0.5}>
            <p className="text-lg md:text-xl lg:text-2xl text-white/75 max-w-3xl mx-auto mb-10 leading-relaxed">
              Creating opportunities, restoring dignity, and building a
              sustainable future for all.
            </p>
          </HeroTextReveal>

          <HeroTextReveal delay={0.7}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/donate"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-accent-500 text-white font-semibold text-lg hover:bg-accent-600 transition-all duration-300 hover:shadow-glow-accent hover:scale-105"
              >
                <Heart className="w-5 h-5" />
                Donate Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/40 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/60 transition-all duration-300"
              >
                <Users className="w-5 h-5" />
                Become a Volunteer
              </Link>
            </div>
          </HeroTextReveal>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
            >
              <div className="w-1 h-2.5 rounded-full bg-white/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========================================
          ABOUT PREVIEW
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-secondary-100">
                  <SmartImage
                    src="/images/about.jpg"
                    alt="About Sri Sweccha Foundation"
                    fallbackClass="bg-gradient-to-br from-primary-100 to-secondary-100"
                    fallbackIcon={
                      <div className="text-center p-8">
                        <Trees className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                        <p className="text-primary-600 font-medium">Community Impact</p>
                      </div>
                    }
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-4 md:-right-8 glass-card rounded-xl p-4 shadow-card-hover">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                      <Heart className="w-6 h-6 text-accent-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold font-heading text-primary-700">25,000+</p>
                      <p className="text-sm text-text-muted">Lives Impacted</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div>
              <SectionHeading
                title="About Sri Sweccha Foundation"
                subtitle="A beacon of hope for vulnerable communities across Telangana."
                center={false}
              />
              <ScrollReveal delay={0.1}>
                <p className="text-text-secondary leading-relaxed mb-6">
                  Sri Sweccha Foundation is a non-governmental, non-political, and
                  non-profit organization registered under the Telangana Societies
                  Registration Act, 2001. We are dedicated to empowering vulnerable
                  communities and addressing social, economic, and environmental
                  challenges through sustainable and inclusive development initiatives.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="text-text-secondary leading-relaxed mb-8">
                  Our vision is to build an inclusive, equitable, and sustainable
                  society where every individual has access to opportunities,
                  resources, and support necessary for a dignified and empowered life.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-glow-primary hover:scale-105 group"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          FOCUS AREAS
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Our Focus Areas"
            subtitle="We work across multiple sectors to create holistic, lasting change in the communities we serve."
          />
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area, i) => (
              <motion.div key={area.title} variants={fadeInUp}>
                <div className="group h-full p-8 rounded-2xl bg-surface-elevated border border-border hover:border-primary-200 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300">
                    {ICON_MAP[area.icon]}
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-text-primary group-hover:text-primary-600 transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          IMPACT STATS
          ======================================== */}
      <section className="section-padding gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/5 animate-float" />
          <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full bg-white/5 animate-float-delayed" />
        </div>
        <div className="container-custom relative z-10">
          <SectionHeading
            title="Our Impact in Numbers"
            subtitle="Measurable change, one community at a time."
            light
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center text-white"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  {STAT_ICONS[stat.icon || ""]}
                </div>
                <AnimatedCounter stat={stat} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          PROGRAMS PREVIEW
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Programs & Initiatives"
            subtitle="Comprehensive programs designed to address the root causes of social challenges."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.slice(0, 6).map((program) => (
              <motion.div key={program.id} variants={fadeInUp}>
                <Link href={`/programs#${program.id}`} className="group block h-full">
                  <div className="h-full rounded-2xl overflow-hidden bg-surface-elevated border border-border hover:border-primary-200 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                    {/* Image placeholder */}
                    <div className="aspect-[16/10] bg-gradient-to-br from-primary-50 to-secondary-50 relative overflow-hidden">
                      <SmartImage
                        src={program.image}
                        alt={program.title}
                        fallbackClass="bg-gradient-to-br from-primary-50 to-secondary-50"
                        fallbackIcon={
                          <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                            {ICON_MAP[program.icon]}
                          </div>
                        }
                      />
                      <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-all duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold font-heading mb-2 text-text-primary group-hover:text-primary-600 transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed mb-4">
                        {program.shortDescription}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 group-hover:gap-2.5 transition-all">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </StaggerReveal>
          <ScrollReveal className="text-center mt-10">
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary-500 text-primary-600 font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300 group"
            >
              View All Programs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================
          SUCCESS STORIES
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Success Stories"
            subtitle="Real stories of transformation and impact from the communities we serve."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUCCESS_STORIES.map((story) => (
              <motion.div key={story.id} variants={fadeInUp}>
                <div className="group h-full rounded-2xl overflow-hidden bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300">
                  <div className="aspect-[16/10] bg-gradient-to-br from-accent-50 to-primary-50 relative overflow-hidden">
                    <SmartImage
                      src={story.image}
                      alt={story.title}
                      fallbackClass="bg-gradient-to-br from-accent-50 to-primary-50"
                      fallbackIcon={<Heart className="w-10 h-10 text-primary-300" />}
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold mb-3">
                      {story.category}
                    </span>
                    <h3 className="text-lg font-bold font-heading mb-2 text-text-primary group-hover:text-primary-600 transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-3">
                      {story.summary}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      {story.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          TESTIMONIALS
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="What People Say"
            subtitle="Hear from the communities and individuals whose lives have been touched by our work."
          />

          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="relative bg-surface-elevated rounded-2xl p-8 md:p-12 border border-border shadow-card">
                {/* Quote mark */}
                <Quote className="w-10 h-10 text-primary-200 mb-6" />

                {/* Testimonial content */}
                <motion.div
                  key={testimonialIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <blockquote className="text-lg md:text-xl text-text-primary leading-relaxed mb-8 italic">
                    &ldquo;{TESTIMONIALS[testimonialIndex].quote}&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-primary-100 relative border border-primary-100">
                      <SmartImage
                        src={TESTIMONIALS[testimonialIndex].avatar}
                        alt={TESTIMONIALS[testimonialIndex].name}
                        fallbackClass="bg-gradient-to-br from-primary-400 to-secondary-400"
                        fallbackIcon={
                          <span className="text-white font-bold text-lg">
                            {TESTIMONIALS[testimonialIndex].name[0]}
                          </span>
                        }
                      />
                    </div>
                    <div>
                      <p className="font-semibold font-heading text-text-primary">
                        {TESTIMONIALS[testimonialIndex].name}
                      </p>
                      <p className="text-sm text-text-muted">
                        {TESTIMONIALS[testimonialIndex].role} ·{" "}
                        {TESTIMONIALS[testimonialIndex].location}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                  <div className="flex gap-2">
                    {TESTIMONIALS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setTestimonialIndex(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          i === testimonialIndex
                            ? "bg-primary-500 w-8"
                            : "bg-primary-200 hover:bg-primary-300"
                        }`}
                        aria-label={`Go to testimonial ${i + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-all"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-all"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================
          GALLERY PREVIEW
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Our Gallery"
            subtitle="A glimpse into the work we do and the communities we serve."
          />
          <StaggerReveal className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.slice(0, 6).map((image, i) => (
              <motion.div key={image.id} variants={scaleIn}>
                <Link href="/gallery" className="group relative block aspect-[4/3] rounded-xl overflow-hidden cursor-pointer">
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    fallbackClass="bg-gradient-to-br from-primary-100 to-secondary-100"
                    fallbackIcon={
                      <span className="text-primary-400 text-sm font-medium">
                        {image.category}
                      </span>
                    }
                  />
                  <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/40 transition-all duration-300 flex items-center justify-center">
                    <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </StaggerReveal>
          <ScrollReveal className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary-500 text-primary-600 font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300 group"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================
          VOLUNTEER CTA
          ======================================== */}
      <CTABanner
        title="Join Our Mission"
        subtitle="Be a part of something bigger. Volunteer your time, skills, and passion to create lasting change in communities that need it most."
        primaryAction="Become a Volunteer"
        primaryHref="/volunteer"
        secondaryAction="Learn More"
        secondaryHref="/about"
      />

      {/* ========================================
          DONATE CTA
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-accent-500 to-accent-600 relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10" />
              <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/10" />
            </div>
            <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
                  Your Contribution Matters
                </h2>
                <p className="text-lg text-white/85 max-w-xl">
                  Every donation, big or small, helps us empower communities,
                  educate children, and create lasting social impact. Together, we
                  can transform lives.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2.5 px-10 py-5 rounded-full bg-white text-accent-700 font-bold text-lg hover:bg-white/90 transition-all duration-300 hover:shadow-elevated hover:scale-105 group"
                >
                  <Heart className="w-5 h-5" />
                  Donate Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT PREVIEW
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Get In Touch"
            subtitle="Have questions or want to get involved? We'd love to hear from you."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div variants={fadeInUp}>
              <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center text-primary-500 mx-auto mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold font-heading mb-2">Email Us</h3>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-secondary-50 flex items-center justify-center text-secondary-500 mx-auto mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-bold font-heading mb-2">Call Us</h3>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-accent-50 flex items-center justify-center text-accent-500 mx-auto mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold font-heading mb-2">Visit Us</h3>
                <p className="text-sm text-text-secondary">
                  {SITE_CONFIG.address}
                </p>
              </div>
            </motion.div>
          </StaggerReveal>
          <ScrollReveal className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-all duration-300 hover:shadow-glow-primary hover:scale-105 group"
            >
              Contact Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
