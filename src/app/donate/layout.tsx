import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Sri Sweccha Foundation with a donation. Your contribution directly funds education, healthcare, women empowerment, and community development programs in Telangana.",
  openGraph: {
    title: "Donate | Sri Sweccha Foundation",
    description:
      "Every donation empowers communities and transforms lives. Donate via UPI, QR code, or bank transfer.",
  },
};

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
