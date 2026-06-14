import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "See the measurable impact of Sri Sweccha Foundation: 25,000+ beneficiaries served, 500+ volunteers, 120+ programs across 85+ communities in Telangana.",
  openGraph: {
    title: "Our Impact | Sri Sweccha Foundation",
    description:
      "Real stories of transformation and measurable impact from communities served by Sri Sweccha Foundation.",
  },
};

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
