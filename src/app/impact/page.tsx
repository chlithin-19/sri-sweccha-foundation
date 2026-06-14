"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import {
  ScrollReveal,
  StaggerReveal,
  SectionHeading,
  AnimatedCounter,
  CTABanner,
  SmartImage,
} from "@/components/shared";
import { fadeInUp } from "@/lib/animations";
import {
  IMPACT_STATS,
  SUCCESS_STORIES,
  TESTIMONIALS,
  PROGRAMS,
} from "@/lib/constants";
import {
  Users,
  HandHeart,
  Award,
  MapPin,
  Heart,
  Quote,
  TrendingUp,
  BarChart3,
  Globe2,
  ArrowRight,
} from "lucide-react";

const STAT_ICONS: Record<string, React.ReactNode> = {
  users: <Users className="w-10 h-10" />,
  "heart-handshake": <HandHeart className="w-10 h-10" />,
  award: <Award className="w-10 h-10" />,
  "map-pin": <MapPin className="w-10 h-10" />,
};

const EXTENDED_STATS = [
  { label: "Trees Planted", value: 50000, suffix: "+", icon: "trees" },
  { label: "Health Camps", value: 180, suffix: "+", icon: "health" },
  { label: "Women Empowered", value: 5200, suffix: "+", icon: "women" },
  { label: "Schools Partnered", value: 45, suffix: "", icon: "schools" },
  { label: "Districts Covered", value: 6, suffix: "+", icon: "districts" },
  { label: "Relief Kits Distributed", value: 5000, suffix: "+", icon: "relief" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="Our Impact"
        subtitle="Measurable change, real transformation. See how your support creates lasting impact across communities."
        breadcrumbs={[{ label: "Impact" }]}
      />

      {/* ========================================
          IMPACT DASHBOARD
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Impact Dashboard"
            subtitle="A snapshot of the measurable change we're creating across Telangana."
          />

          {/* Primary Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {IMPACT_STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white mx-auto mb-4">
                    {STAT_ICONS[stat.icon || ""]}
                  </div>
                  <AnimatedCounter
                    stat={stat}
                    className="[&>span]:text-primary-600"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Extended Stats */}
          <StaggerReveal className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {EXTENDED_STATS.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp}>
                <div className="text-center p-5 rounded-xl bg-primary-50 border border-primary-100">
                  <AnimatedCounter
                    stat={stat}
                    className="[&>span]:text-2xl [&>span]:text-primary-700 [&>p]:text-xs [&>p]:text-primary-600"
                  />
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          IMPACT VISUALIZATION
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Impact Across Sectors"
            subtitle="Our comprehensive approach ensures holistic development across every community we serve."
          />
          <div className="max-w-4xl mx-auto">
            {PROGRAMS.slice(0, 5).map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.05}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-semibold text-text-secondary w-40 shrink-0 text-right">
                    {program.title.split("(")[0].split("&")[0].trim()}
                  </span>
                  <div className="flex-1 h-10 bg-surface-elevated rounded-full overflow-hidden border border-border">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${60 + i * 8}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full gradient-primary flex items-center justify-end pr-4"
                    >
                      <span className="text-xs font-bold text-white">
                        {program.stats[0]?.value.toLocaleString()}
                        {program.stats[0]?.suffix}
                      </span>
                    </motion.div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          SUCCESS STORIES
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Stories of Transformation"
            subtitle="Real stories of hope, resilience, and empowerment from the communities we serve."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUCCESS_STORIES.map((story) => (
              <motion.div key={story.id} variants={fadeInUp}>
                <div className="h-full rounded-2xl overflow-hidden bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300 group">
                  <div className="aspect-[16/10] bg-gradient-to-br from-primary-100 to-accent-50 relative overflow-hidden">
                    <SmartImage
                      src={story.image}
                      alt={story.title}
                      fallbackClass="bg-gradient-to-br from-primary-100 to-accent-50"
                      fallbackIcon={<Heart className="w-10 h-10 text-primary-300 group-hover:scale-110 transition-transform" />}
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold mb-3">
                      {story.category}
                    </span>
                    <h3 className="text-lg font-bold font-heading mb-2 text-text-primary">
                      {story.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                      {story.content}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-text-muted pt-4 border-t border-border">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {story.beneficiary}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {story.location}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          BENEFICIARY TESTIMONIALS
          ======================================== */}
      <section className="section-padding gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-white/5 animate-float" />
          <div className="absolute bottom-10 left-10 w-36 h-36 rounded-full bg-white/5 animate-float-delayed" />
        </div>
        <div className="container-custom relative z-10">
          <SectionHeading
            title="Voices of Impact"
            subtitle="Hear directly from the people whose lives have been transformed."
            light
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <motion.div key={t.id} variants={fadeInUp}>
                <div className="p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                  <Quote className="w-8 h-8 text-accent-400 mb-4" />
                  <blockquote className="text-white/90 leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-sm text-white/60">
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
          GEOGRAPHIC IMPACT MAP
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Geographic Reach"
            subtitle="Our programs span across multiple districts of Telangana, reaching the most underserved communities."
          />
          <ScrollReveal>
            <div className="max-w-4xl mx-auto">
              {/* Stylized map placeholder */}
              <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-primary-50 via-surface-elevated to-secondary-50 border border-border flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle, var(--color-primary-500) 1px, transparent 1px)`,
                    backgroundSize: "30px 30px",
                  }}
                />
                <div className="text-center relative z-10">
                  <Globe2 className="w-16 h-16 text-primary-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold font-heading text-text-primary mb-2">
                    Active Across Telangana
                  </h3>
                  <p className="text-text-secondary max-w-md mx-auto">
                    Reaching communities across 6+ districts including Hyderabad,
                    Warangal, Karimnagar, Nalgonda, Medak, and Jangaon.
                  </p>
                  {/* District dots */}
                  <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
                    {["Hyderabad", "Warangal", "Karimnagar", "Nalgonda", "Medak", "Jangaon"].map(
                      (district) => (
                        <span
                          key={district}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                          {district}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================
          COMMUNITY TRANSFORMATION
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Community Transformation"
            subtitle="How our holistic approach transforms entire communities, not just individuals."
          />
          <div className="max-w-4xl mx-auto">
            {[
              {
                title: "Mallampalli Village — A WASH Success Story",
                before: "85% of households lacked access to clean drinking water. Waterborne diseases were rampant, affecting children the most.",
                after: "After installing water purification systems and conducting hygiene education, waterborne diseases dropped by 85% within 6 months.",
              },
              {
                title: "Jangaon Women's Cooperative — Economic Empowerment",
                before: "15 women with no formal employment or independent income, dependent entirely on seasonal farm labor.",
                after: "A thriving handicrafts cooperative with each member earning ₹15,000/month, supporting their families independently.",
              },
            ].map((story, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="mb-8 last:mb-0 p-8 rounded-2xl bg-surface-elevated border border-border">
                  <h3 className="text-xl font-bold font-heading text-text-primary mb-6">
                    {story.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-xl bg-red-50 border border-red-100">
                      <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold mb-3">
                        Before
                      </span>
                      <p className="text-sm text-red-800/80 leading-relaxed">
                        {story.before}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-green-50 border border-green-100">
                      <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-3">
                        After
                      </span>
                      <p className="text-sm text-green-800/80 leading-relaxed">
                        {story.after}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Help Us Create More Impact"
        subtitle="Every contribution multiplies our reach. Join us in transforming more lives and communities."
        primaryAction="Donate Now"
        primaryHref="/donate"
        secondaryAction="See Our Programs"
        secondaryHref="/programs"
      />
    </>
  );
}
