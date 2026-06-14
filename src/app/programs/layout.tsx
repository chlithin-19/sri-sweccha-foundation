import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs & Initiatives",
  description:
    "Explore Sri Sweccha Foundation's programs: education, women empowerment, healthcare, WASH, environmental conservation, disability support, disaster relief, and community development.",
  openGraph: {
    title: "Programs & Initiatives | Sri Sweccha Foundation",
    description:
      "Comprehensive programs designed to address social, economic, and environmental challenges in communities across Telangana.",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
