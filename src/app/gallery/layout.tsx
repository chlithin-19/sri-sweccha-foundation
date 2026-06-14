import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from Sri Sweccha Foundation's programs, community events, health camps, educational initiatives, and environmental drives across Telangana.",
  openGraph: {
    title: "Gallery | Sri Sweccha Foundation",
    description:
      "A visual journey through our programs, events, and the communities we serve.",
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
