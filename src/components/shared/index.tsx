"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  heroTextReveal,
} from "@/lib/animations";
import type { Stat } from "@/lib/types";

/* ========================================
   ScrollReveal
   ======================================== */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ========================================
   StaggerReveal
   ======================================== */
export function StaggerReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ========================================
   HeroTextReveal
   ======================================== */
export function HeroTextReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={heroTextReveal}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ========================================
   AnimatedCounter
   ======================================== */
export function AnimatedCounter({
  stat,
  className = "",
}: {
  stat: Stat;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const target = stat.value;
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, stat.value]);

  return (
    <div ref={ref} className={className}>
      <span className="text-4xl md:text-5xl font-bold font-heading tabular-nums">
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </span>
      <p className="mt-2 text-sm md:text-base opacity-90">{stat.label}</p>
    </div>
  );
}

/* ========================================
   SectionHeading
   ======================================== */
export function SectionHeading({
  title,
  subtitle,
  center = true,
  light = false,
  className = "",
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <ScrollReveal className={`mb-12 md:mb-16 ${center ? "text-center" : ""} ${className}`}>
      <div className="inline-flex items-center gap-2 mb-4">
        <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-primary-500"}`} />
        <span className={`text-sm font-semibold tracking-widest uppercase ${light ? "text-white/70" : "text-primary-500"}`}>
          {title.split(" ")[0]}
        </span>
        <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-primary-500"}`} />
      </div>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold font-heading leading-tight ${
          light ? "text-white" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg md:text-xl max-w-3xl leading-relaxed ${
            center ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-text-secondary"}`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}

/* ========================================
   CTABanner
   ======================================== */
export function CTABanner({
  title,
  subtitle,
  primaryAction,
  primaryHref,
  secondaryAction,
  secondaryHref,
  variant = "primary",
}: {
  title: string;
  subtitle: string;
  primaryAction: string;
  primaryHref: string;
  secondaryAction?: string;
  secondaryHref?: string;
  variant?: "primary" | "accent";
}) {
  return (
    <section
      className={`section-padding ${
        variant === "primary" ? "gradient-hero" : "bg-accent-500"
      } relative overflow-hidden`}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5 animate-float" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/5 animate-float-delayed" />
      </div>

      <div className="container-custom relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-white mb-6">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={primaryHref}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-primary-700 font-semibold text-lg hover:bg-white/90 transition-all duration-300 hover:shadow-elevated hover:scale-105"
            >
              {primaryAction}
            </a>
            {secondaryAction && secondaryHref && (
              <a
                href={secondaryHref}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300"
              >
                {secondaryAction}
              </a>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ========================================
   Lightbox
   ======================================== */
export function Lightbox({
  src,
  alt,
  isOpen,
  onClose,
}: {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-white/80 hover:text-white text-lg font-medium transition-colors"
              aria-label="Close lightbox"
            >
              ✕ Close
            </button>
            <div className="w-full h-full flex items-center justify-center bg-neutral-900 rounded-xl overflow-hidden relative aspect-video">
              <SmartImage
                src={src}
                alt={alt}
                fallbackClass="bg-gradient-to-br from-primary-500/20 to-secondary-500/20"
                fallbackIcon={<p className="text-white/60 text-lg text-center p-4">{alt}</p>}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ========================================
   SmartImage
   ======================================== */
export function SmartImage({
  src,
  alt,
  className = "",
  fallbackClass = "bg-gradient-to-br from-primary-100 to-secondary-100",
  fallbackIcon,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackClass?: string;
  fallbackIcon?: React.ReactNode;
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Reset state if src changes
    setError(false);
    setLoaded(false);

    // If image is already complete (cached/loaded prior to hydration)
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setError(true);
      }
    }
  }, [src]);

  if (!src || error) {
    return (
      <div className={`absolute inset-0 flex items-center justify-center ${fallbackClass}`}>
        {fallbackIcon || (
          <span className="text-text-muted/40 text-xs text-center p-2 leading-relaxed">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Background/placeholder displayed while loading */}
      {!loaded && (
        <div className={`absolute inset-0 flex items-center justify-center animate-pulse ${fallbackClass}`}>
          {fallbackIcon}
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`object-cover w-full h-full transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
}

