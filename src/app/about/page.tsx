"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import {
  ScrollReveal,
  StaggerReveal,
  SectionHeading,
  CTABanner,
  SmartImage,
} from "@/components/shared";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/animations";
import { CORE_VALUES, TIMELINE } from "@/lib/constants";
import {
  ShieldCheck,
  Scale,
  Eye,
  Leaf,
  Heart,
  Zap,
  Target,
  Globe,
  Lightbulb,
  ArrowRight,
  Users,
  BookOpen,
  HandHeart,
  HeartPulse,
} from "lucide-react";

const VALUE_ICONS: Record<string, React.ReactNode> = {
  "shield-check": <ShieldCheck className="w-7 h-7" />,
  scale: <Scale className="w-7 h-7" />,
  eye: <Eye className="w-7 h-7" />,
  leaf: <Leaf className="w-7 h-7" />,
  heart: <Heart className="w-7 h-7" />,
  zap: <Zap className="w-7 h-7" />,
};

const VALUE_COLORS = [
  "from-primary-500 to-primary-700",
  "from-secondary-500 to-secondary-700",
  "from-accent-500 to-accent-600",
  "from-primary-400 to-secondary-600",
  "from-accent-400 to-primary-500",
  "from-secondary-400 to-primary-600",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Discover our journey of empowerment, impact, and transformation."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* ========================================
          ORGANIZATION OVERVIEW
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeading
                title="Who We Are"
                subtitle="A foundation built on the principles of service, sustainability, and social justice."
                center={false}
              />
              <ScrollReveal delay={0.1}>
                <p className="text-text-secondary leading-relaxed mb-6">
                  Sri Sweccha Foundation is a non-governmental, non-political, and
                  non-profit organization registered under the Telangana Societies
                  Registration Act, 2001. Founded with a deep commitment to social
                  transformation, we work tirelessly to bridge the gap between
                  privilege and marginalization.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="text-text-secondary leading-relaxed mb-6">
                  Our work spans across education, healthcare, women empowerment,
                  environmental conservation, disability support, senior citizen
                  welfare, disaster relief, and community development. Every program
                  we design is rooted in the principles of sustainability,
                  inclusivity, and measurable impact.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="text-text-secondary leading-relaxed">
                  We believe that lasting change comes from within communities. That
                  is why we partner with local leaders, volunteers, and stakeholders
                  to co-create solutions that address the unique needs of each
                  community we serve.
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 via-secondary-50 to-accent-50 relative overflow-hidden">
                  <SmartImage
                    src="/images/about.jpg"
                    alt="Building an Inclusive Society"
                    fallbackClass="bg-gradient-to-br from-primary-100 via-secondary-50 to-accent-50"
                    fallbackIcon={
                      <div className="text-center">
                        <Globe className="w-20 h-20 text-primary-400 mx-auto mb-4" />
                        <p className="text-primary-600 font-heading font-semibold text-lg">Building an Inclusive Society</p>
                      </div>
                    }
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl gradient-primary opacity-20 -z-10" />
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl gradient-accent opacity-20 -z-10" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================
          VISION & MISSION
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading title="Vision & Mission" />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <ScrollReveal>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-surface-elevated border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-primary mb-4">
                  Our Vision
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  To build an inclusive, equitable, and sustainable society where
                  every individual, regardless of social or economic background, has
                  access to opportunities, resources, and support necessary for a
                  dignified and empowered life.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="h-full p-8 md:p-10 rounded-2xl bg-surface-elevated border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-accent-50 flex items-center justify-center mb-6">
                  <Lightbulb className="w-7 h-7 text-accent-500" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-primary mb-4">
                  Our Mission
                </h3>
                <ul className="space-y-3 text-text-secondary leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                    Empower women, youth, children, senior citizens, and persons with
                    disabilities through education, skill development, and livelihood
                    opportunities.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                    Promote health, sanitation, hygiene, and environmental sustainability.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                    Support poverty alleviation and community development initiatives.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                    Provide disaster relief, rehabilitation, and social welfare services.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                    Foster inclusive growth, gender equality, and social justice.
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ========================================
          CORE VALUES
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide every action we take and every decision we make."
          />
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CORE_VALUES.map((value, index) => (
              <motion.div key={value.title} variants={fadeInUp}>
                <div className="group h-full p-8 rounded-2xl bg-surface-elevated border border-border hover:border-primary-200 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${VALUE_COLORS[index]} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {VALUE_ICONS[value.icon]}
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-text-primary">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          WHY WE EXIST
          ======================================== */}
      <section className="section-padding gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-white/5 animate-float" />
          <div className="absolute bottom-10 left-10 w-36 h-36 rounded-full bg-white/5 animate-float-delayed" />
        </div>
        <div className="container-custom relative z-10">
          <SectionHeading
            title="Why We Exist"
            subtitle="Because millions still lack access to basic education, healthcare, clean water, and livelihood opportunities."
            light
          />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: <BookOpen className="w-8 h-8" />,
                stat: "30%",
                text: "of children in rural Telangana still lack access to quality education and digital learning resources.",
              },
              {
                icon: <HeartPulse className="w-8 h-8" />,
                stat: "45%",
                text: "of rural communities have limited access to basic healthcare, preventive health programs, and mental health support.",
              },
              {
                icon: <Users className="w-8 h-8" />,
                stat: "60%",
                text: "of women in underserved areas lack economic independence and access to skill development opportunities.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                    {item.icon}
                  </div>
                  <p className="text-4xl font-bold font-heading text-accent-400 mb-3">
                    {item.stat}
                  </p>
                  <p className="text-white/75 leading-relaxed text-sm">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          TIMELINE
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Our Journey"
            subtitle="Key milestones in our mission to empower communities and create lasting change."
          />
          <div className="max-w-3xl mx-auto">
            {TIMELINE.map((event, index) => (
              <ScrollReveal key={event.year} delay={index * 0.05}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-glow-primary">
                      {event.year.slice(2)}
                    </div>
                    {index < TIMELINE.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-primary-300 to-primary-100 mt-2" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-primary-500">
                        {event.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold font-heading text-text-primary mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          LEADERSHIP
          ======================================== */}
      <section className="section-padding bg-surface-muted">
        <div className="container-custom">
          <SectionHeading
            title="Our Leadership"
            subtitle="Dedicated individuals driving our mission forward."
          />
          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Dr. K. Srinivasa Rao",
                role: "Founder & President",
                image: "/images/testimonials/avatar-2.jpg"
              },
              {
                name: "M. Anitha Reddy",
                role: "Secretary",
                image: "/images/testimonials/avatar-3.jpg"
              },
              {
                name: "G. Venkat Ramana",
                role: "Treasurer",
                image: "/images/testimonials/avatar-4.jpg"
              },
            ].map((leader, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="text-center p-8 rounded-2xl bg-surface-elevated border border-border hover:shadow-card-hover transition-all duration-300">
                  <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 bg-primary-100 mx-auto mb-5 relative border-2 border-primary-500/20 shadow-sm">
                    <SmartImage
                      src={leader.image}
                      alt={leader.name}
                      fallbackClass="bg-gradient-to-br from-primary-200 to-secondary-200"
                      fallbackIcon={<Users className="w-10 h-10 text-primary-500" />}
                    />
                  </div>
                  <p className="text-sm font-semibold text-primary-600 mb-1">{leader.role}</p>
                  <h3 className="text-lg font-bold font-heading text-text-primary">
                    {leader.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ========================================
          FUTURE GOALS
          ======================================== */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            title="Future Goals"
            subtitle="Our ambitious roadmap towards Vision 2030."
          />
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Reach 100,000 beneficiaries across all 33 districts of Telangana",
              "Establish 50 digital learning centers in underserved areas",
              "Plant 200,000 trees and create 10 biodiversity conservation zones",
              "Empower 10,000 women through skill development and microfinance",
              "Deploy 10 mobile medical units for remote healthcare delivery",
              "Launch a comprehensive disaster preparedness program across Telangana",
            ].map((goal, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <div className="flex items-start gap-4 p-6 rounded-xl bg-surface-elevated border border-border hover:border-primary-200 transition-all duration-300">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4 text-primary-500" />
                  </div>
                  <p className="text-text-secondary leading-relaxed">{goal}</p>
                </div>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title="Be Part of Our Story"
        subtitle="Join us in our mission to create a more equitable, sustainable, and empowered society."
        primaryAction="Donate Now"
        primaryHref="/donate"
        secondaryAction="Volunteer"
        secondaryHref="/volunteer"
      />
    </>
  );
}
