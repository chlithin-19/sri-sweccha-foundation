import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sri Sweccha Foundation — our vision, mission, core values, and journey towards empowering communities in Telangana, India. A registered non-profit NGO.",
  openGraph: {
    title: "About Us | Sri Sweccha Foundation",
    description:
      "Discover the vision, mission, and impact of Sri Sweccha Foundation — empowering vulnerable communities through education, healthcare, and sustainable development.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
