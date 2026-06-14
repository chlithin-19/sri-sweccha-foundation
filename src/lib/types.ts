export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon?: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  icon: string;
  image: string;
  stats: Stat[];
  achievements: string[];
  futurePlans: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  avatar: string;
}

export interface SuccessStory {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: string;
  beneficiary: string;
  location: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export type GalleryCategory =
  | "All"
  | "Education"
  | "Healthcare"
  | "Environment"
  | "Women Empowerment"
  | "Community Events";

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface DonationTier {
  amount: number;
  label: string;
  impact: string;
}

export interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  areasOfInterest: string[];
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
