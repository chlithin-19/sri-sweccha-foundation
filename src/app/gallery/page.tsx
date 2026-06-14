"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import {
  ScrollReveal,
  SectionHeading,
  Lightbox,
  CTABanner,
  SmartImage,
} from "@/components/shared";
import { GALLERY_IMAGES } from "@/lib/constants";
import type { GalleryCategory } from "@/lib/types";
import { ZoomIn } from "lucide-react";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Education",
  "Healthcare",
  "Environment",
  "Women Empowerment",
  "Community Events",
];

const CATEGORY_COLORS: Record<string, string> = {
  All: "from-primary-500 to-secondary-500",
  Education: "from-primary-400 to-primary-600",
  Healthcare: "from-secondary-400 to-secondary-600",
  Environment: "from-primary-500 to-primary-700",
  "Women Empowerment": "from-accent-400 to-accent-600",
  "Community Events": "from-secondary-500 to-primary-500",
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxImage(null), []);

  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="A visual journey through our programs, events, and the communities we serve."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="section-padding bg-surface">
        <div className="container-custom">
          {/* Category Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-primary-500 text-white shadow-glow-primary"
                      : "bg-surface-elevated border border-border text-text-secondary hover:border-primary-300 hover:text-primary-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Masonry Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, i) => {
                // Vary heights for masonry effect
                const heights = ["aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]"];
                const heightClass = heights[i % heights.length];

                return (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="break-inside-avoid"
                  >
                    <div
                      className={`group relative ${heightClass} rounded-xl overflow-hidden cursor-pointer bg-gradient-to-br ${
                        CATEGORY_COLORS[image.category]
                      } bg-opacity-20`}
                      onClick={() =>
                        setLightboxImage({ src: image.src, alt: image.alt })
                      }
                    >
                      {/* Placeholder content */}
                      <SmartImage
                        src={image.src}
                        alt={image.alt}
                        fallbackClass="bg-gradient-to-br from-primary-100/80 to-secondary-100/80"
                        fallbackIcon={
                          <div className="text-center p-4">
                            <span className="inline-block px-3 py-1 rounded-full bg-white/80 text-primary-600 text-xs font-semibold mb-2">
                              {image.category}
                            </span>
                            <p className="text-sm text-primary-700/60 max-w-[200px]">
                              {image.alt}
                            </p>
                          </div>
                        }
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/50 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                          <ZoomIn className="w-8 h-8 text-white mx-auto mb-2" />
                          <p className="text-white text-sm font-medium px-4">
                            {image.alt}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <Lightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          isOpen={!!lightboxImage}
          onClose={closeLightbox}
        />
      )}

      <CTABanner
        title="Be Part of Our Story"
        subtitle="Join us as a volunteer or supporter and help us create more moments of impact and transformation."
        primaryAction="Get Involved"
        primaryHref="/volunteer"
        secondaryAction="Donate Now"
        secondaryHref="/donate"
      />
    </>
  );
}
