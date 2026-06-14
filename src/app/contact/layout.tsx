import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Sri Sweccha Foundation. Reach out for partnerships, queries, volunteering, or donation support. Located in Hyderabad, Telangana.",
  openGraph: {
    title: "Contact Us | Sri Sweccha Foundation",
    description:
      "Have questions or want to get involved? Contact Sri Sweccha Foundation today.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
