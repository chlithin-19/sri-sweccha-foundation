import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Volunteer",
  description:
    "Join Sri Sweccha Foundation as a volunteer. Make a real difference in education, healthcare, women empowerment, and community development across Telangana.",
  openGraph: {
    title: "Volunteer | Sri Sweccha Foundation",
    description:
      "Join 500+ volunteers making a real difference in communities across Telangana. Register today!",
  },
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
