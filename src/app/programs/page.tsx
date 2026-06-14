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
import { PROGRAMS } from "@/lib/constants";
import {
  GraduationCap,
  Users,
  HeartPulse,
  Droplets,
  Trees,
  Accessibility,
  HandHeart,
  ShieldAlert,
  Building2,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  "graduation-cap": <GraduationCap className="w-8 h-8" />,
  users: <Users className="w-8 h-8" />,
  "heart-pulse": <HeartPulse className="w-8 h-8" />,
  droplets: <Droplets className="w-8 h-8" />,
  trees: <Trees className="w-8 h-8" />,
  accessibility: <Accessibility className="w-8 h-8" />,
  "hand-heart": <HandHeart className="w-8 h-8" />,
  "shield-alert": <ShieldAlert className="w-8 h-8" />,
  "building-2": <Building2 className="w-8 h-8" />,
};

const GRADIENT_CLASSES = [
  "from-primary-500 to-primary-700",
  "from-secondary-500 to-secondary-700",
  "from-accent-500 to-accent-600",
  "from-primary-600 to-secondary-600",
  "from-primary-400 to-primary-600",
  "from-secondary-400 to-primary-500",
  "from-accent-400 to-primary-500",
  "from-primary-500 to-secondary-500",
  "from-secondary-500 to-accent-500",
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Programs & Initiatives"
        subtitle="Comprehensive programs designed to address the root causes of social challenges and create lasting, measurable impact."
        breadcrumbs={[{ label: "Programs & Initiatives" }]}
      />

      {/* Programs Overview */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="What We Do"
            subtitle="Our programs span 9 focus areas, each designed to address critical social needs through sustainable, community-driven approaches."
          />

          {/* Quick navigation */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {PROGRAMS.map((program) => (
                <a
                  key={program.id}
                  href={`#${program.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-elevated border border-border text-sm text-text-secondary hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all duration-300"
                >
                  <div className="w-5 h-5 flex items-center justify-center text-primary-500">
                    {ICON_MAP[program.icon] ? (
                      <span className="scale-[0.6]">{ICON_MAP[program.icon]}</span>
                    ) : null}
                  </div>
                  {program.title.split("(")[0].trim()}
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Individual Program Sections */}
      {PROGRAMS.map((program, index) => (
        <section
          key={program.id}
          id={program.id}
          className={`section-padding ${
            index % 2 === 0 ? "bg-surface" : "bg-surface-muted"
          }`}
        >
          <div className="container-custom">
            <div
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-start ${
                index % 2 !== 0 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Image / Banner */}
              <ScrollReveal className={index % 2 !== 0 ? "lg:order-2" : ""}>
                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 relative overflow-hidden">
                    <SmartImage
                      src={program.image}
                      alt={program.title}
                      fallbackClass="bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50"
                      fallbackIcon={
                        <div className="text-center p-8">
                          <div
                            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${GRADIENT_CLASSES[index]} flex items-center justify-center text-white mx-auto mb-4`}
                          >
                            {ICON_MAP[program.icon]}
                          </div>
                          <p className="text-primary-600 font-heading font-semibold">
                            {program.title}
                          </p>
                        </div>
                      }
                    />
                  </div>

                  {/* Stats overlay card */}
                  <div className="absolute -bottom-6 -right-4 md:-right-8 glass-card rounded-xl p-5 shadow-card-hover max-w-[220px]">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${GRADIENT_CLASSES[index]} flex items-center justify-center text-white shrink-0`}
                      >
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-lg font-bold font-heading text-primary-700">
                          {program.stats[0]?.value.toLocaleString()}
                          {program.stats[0]?.suffix}
                        </p>
                        <p className="text-xs text-text-muted">
                          {program.stats[0]?.label}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Content */}
              <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                <ScrollReveal>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${GRADIENT_CLASSES[index]} flex items-center justify-center text-white`}
                    >
                      {ICON_MAP[program.icon]}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-text-primary">
                      {program.title}
                    </h2>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {program.description}
                  </p>
                </ScrollReveal>

                {/* Impact Metrics */}
                <ScrollReveal delay={0.15}>
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {program.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="text-center p-4 rounded-xl bg-surface-elevated border border-border"
                      >
                        <AnimatedCounter
                          stat={stat}
                          className="[&>span]:text-2xl [&>span]:text-primary-600"
                        />
                      </div>
                    ))}
                  </div>
                </ScrollReveal>

                {/* Achievements */}
                <ScrollReveal delay={0.2}>
                  <h3 className="text-lg font-bold font-heading mb-4 text-text-primary">
                    Key Achievements
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {program.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-text-secondary leading-relaxed">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>

                {/* Future Plans */}
                <ScrollReveal delay={0.25}>
                  <h3 className="text-lg font-bold font-heading mb-4 text-text-primary">
                    Future Plans
                  </h3>
                  <ul className="space-y-3">
                    {program.futurePlans.map((plan, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ArrowRight className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-text-secondary leading-relaxed">
                          {plan}
                        </span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <CTABanner
        title="Support Our Programs"
        subtitle="Your contribution directly funds the programs that transform lives. Help us reach more communities."
        primaryAction="Donate Now"
        primaryHref="/donate"
        secondaryAction="Volunteer With Us"
        secondaryHref="/volunteer"
      />
    </>
  );
}
