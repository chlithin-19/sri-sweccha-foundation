import type {
  NavLink,
  Program,
  Testimonial,
  SuccessStory,
  CoreValue,
  TimelineEvent,
  DonationTier,
  GalleryImage,
  Stat,
} from "./types";

export const SITE_CONFIG = {
  name: "Sri Sweccha Foundation",
  tagline: "Empowering Communities. Transforming Lives.",
  description:
    "Sri Sweccha Foundation is a non-governmental, non-political, and non-profit organization dedicated to empowering vulnerable communities through sustainable development.",
  url: "https://sriswecchafoundation.org",
  email: "info@sriswecchafoundation.org",
  phone: "+91 98765 43210",
  address:
    "Hyderabad, Telangana, India",
  social: {
    facebook: "https://facebook.com/sriswecchafoundation",
    twitter: "https://twitter.com/srisweccha",
    instagram: "https://instagram.com/sriswecchafoundation",
    linkedin: "https://linkedin.com/company/sriswecchafoundation",
    youtube: "https://youtube.com/@sriswecchafoundation",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Gallery", href: "/gallery" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Contact", href: "/contact" },
];

export const IMPACT_STATS: Stat[] = [
  { label: "Beneficiaries Served", value: 25000, suffix: "+", icon: "users" },
  { label: "Active Volunteers", value: 500, suffix: "+", icon: "heart-handshake" },
  { label: "Programs Conducted", value: 120, suffix: "+", icon: "award" },
  { label: "Communities Reached", value: 85, suffix: "+", icon: "map-pin" },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Integrity",
    description:
      "We uphold the highest standards of honesty and ethical conduct in all our operations.",
    icon: "shield-check",
  },
  {
    title: "Equality",
    description:
      "We believe in the inherent worth of every individual and strive for equal access to opportunities.",
    icon: "scale",
  },
  {
    title: "Transparency",
    description:
      "We maintain open and accountable processes, ensuring trust with our communities and stakeholders.",
    icon: "eye",
  },
  {
    title: "Sustainability",
    description:
      "We design our programs for long-term impact, preserving resources for future generations.",
    icon: "leaf",
  },
  {
    title: "Compassion",
    description:
      "We approach every individual and community with empathy, care, and understanding.",
    icon: "heart",
  },
  {
    title: "Empowerment",
    description:
      "We equip individuals with knowledge, skills, and resources to drive their own transformation.",
    icon: "zap",
  },
];

export const PROGRAMS: Program[] = [
  {
    id: "education",
    title: "Education & Literacy",
    shortDescription:
      "Providing quality education, digital literacy, and scholarship programs to underprivileged children and youth.",
    description:
      "Our education programs focus on bridging the learning gap for underprivileged children and youth. Through digital literacy workshops, after-school tutoring centers, scholarship programs, and school infrastructure development, we ensure that every child has access to quality education regardless of their socio-economic background.",
    icon: "graduation-cap",
    image: "/images/programs/education.jpg",
    stats: [
      { label: "Students Supported", value: 8500, suffix: "+" },
      { label: "Schools Partnered", value: 45 },
      { label: "Scholarships Awarded", value: 320 },
    ],
    achievements: [
      "Established 12 digital learning centers in rural Telangana",
      "Achieved 95% pass rate among supported students",
      "Distributed 15,000+ educational kits to underserved schools",
      "Trained 200+ teachers in modern pedagogical methods",
    ],
    futurePlans: [
      "Expand digital learning centers to 30 new locations",
      "Launch vocational training programs for school dropouts",
      "Establish a mobile library initiative for remote villages",
    ],
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment",
    shortDescription:
      "Empowering women through skill development, microfinance, legal awareness, and leadership training.",
    description:
      "We believe in the transformative power of empowering women. Our programs include self-help group formation, skill development workshops (tailoring, handicrafts, digital skills), microfinance support, legal awareness campaigns, and leadership training. We strive to create an environment where women can achieve economic independence and social recognition.",
    icon: "users",
    image: "/images/programs/women-empowerment.jpg",
    stats: [
      { label: "Women Empowered", value: 5200, suffix: "+" },
      { label: "Self-Help Groups", value: 85 },
      { label: "Micro-Enterprises Created", value: 150 },
    ],
    achievements: [
      "Formed 85 self-help groups across 6 districts",
      "Helped 150+ women start their own micro-enterprises",
      "Conducted 200+ legal awareness workshops",
      "Trained 3,000+ women in digital literacy skills",
    ],
    futurePlans: [
      "Launch women's cooperative for handmade products",
      "Expand microfinance programs to 5 new districts",
      "Establish women's leadership academy",
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    shortDescription:
      "Delivering accessible healthcare services, health camps, and awareness programs to underserved communities.",
    description:
      "Our healthcare initiatives bring essential medical services to communities with limited access. We organize free health camps, mobile medical units, maternal and child health programs, mental health awareness campaigns, and preventive healthcare education. We partner with hospitals and medical professionals to ensure quality care reaches those who need it most.",
    icon: "heart-pulse",
    image: "/images/programs/healthcare.jpg",
    stats: [
      { label: "Health Camps Organized", value: 180, suffix: "+" },
      { label: "Patients Treated", value: 12000, suffix: "+" },
      { label: "Villages Covered", value: 60 },
    ],
    achievements: [
      "Organized 180+ free health camps in rural areas",
      "Provided healthcare access to 12,000+ individuals",
      "Distributed medicines worth ₹25 lakhs",
      "Launched mental health helpline for rural communities",
    ],
    futurePlans: [
      "Deploy 3 mobile medical units for remote areas",
      "Establish telemedicine centers in 20 villages",
      "Launch comprehensive maternal health program",
    ],
  },
  {
    id: "wash",
    title: "WASH (Water, Sanitation & Hygiene)",
    shortDescription:
      "Ensuring clean water access, sanitation infrastructure, and hygiene education for healthier communities.",
    description:
      "Our WASH programs address the critical need for clean water, proper sanitation, and hygiene education. We install water purification systems, construct sanitation facilities, conduct hygiene awareness campaigns, and promote menstrual hygiene management. These initiatives directly reduce waterborne diseases and improve community health outcomes.",
    icon: "droplets",
    image: "/images/programs/wash.jpg",
    stats: [
      { label: "Water Systems Installed", value: 75, suffix: "+" },
      { label: "Sanitation Units Built", value: 200, suffix: "+" },
      { label: "People Impacted", value: 15000, suffix: "+" },
    ],
    achievements: [
      "Installed 75+ water purification systems in villages",
      "Built 200+ sanitation units in underserved areas",
      "Reached 15,000+ people with hygiene awareness",
      "Distributed 5,000+ menstrual hygiene kits",
    ],
    futurePlans: [
      "Implement rainwater harvesting in 50 communities",
      "Build community sanitation complexes in 10 locations",
      "Launch school-based hygiene education for 100 schools",
    ],
  },
  {
    id: "environment",
    title: "Environmental Conservation",
    shortDescription:
      "Protecting the environment through tree planting, waste management, and sustainable agriculture practices.",
    description:
      "Our environmental programs focus on creating a sustainable future through community-driven conservation. We conduct large-scale tree plantation drives, waste management and recycling programs, sustainable agriculture training, and environmental awareness campaigns. We empower communities to become stewards of their natural resources.",
    icon: "trees",
    image: "/images/programs/environment.jpg",
    stats: [
      { label: "Trees Planted", value: 50000, suffix: "+" },
      { label: "Clean-Up Drives", value: 95, suffix: "+" },
      { label: "Farmers Trained", value: 800, suffix: "+" },
    ],
    achievements: [
      "Planted 50,000+ trees across Telangana",
      "Organized 95+ community clean-up drives",
      "Trained 800+ farmers in sustainable agriculture",
      "Established 10 community composting centers",
    ],
    futurePlans: [
      "Launch solar energy initiative for rural communities",
      "Establish biodiversity conservation zones",
      "Plant 100,000 more trees by 2027",
    ],
  },
  {
    id: "disability-support",
    title: "Disability Support",
    shortDescription:
      "Providing assistive devices, therapy, skill training, and inclusive opportunities for persons with disabilities.",
    description:
      "We work to create an inclusive society where persons with disabilities can live with dignity and independence. Our programs include providing assistive devices, organizing physiotherapy and rehabilitation camps, conducting skill development workshops, advocating for disability rights, and creating accessible community spaces.",
    icon: "accessibility",
    image: "/images/programs/disability.jpg",
    stats: [
      { label: "Persons Supported", value: 1200, suffix: "+" },
      { label: "Devices Distributed", value: 500, suffix: "+" },
      { label: "Skill Workshops", value: 40, suffix: "+" },
    ],
    achievements: [
      "Distributed 500+ assistive devices (wheelchairs, hearing aids)",
      "Organized 40+ rehabilitation and therapy camps",
      "Conducted disability rights awareness in 30+ communities",
      "Enabled 100+ persons with disabilities to gain employment",
    ],
    futurePlans: [
      "Establish disability resource center in Hyderabad",
      "Launch inclusive sports program",
      "Expand employment training to 5 new trades",
    ],
  },
  {
    id: "senior-citizen",
    title: "Senior Citizen Welfare",
    shortDescription:
      "Supporting elderly individuals with healthcare, social engagement, legal aid, and emotional support.",
    description:
      "Our senior citizen welfare programs address the unique needs of the elderly population. We provide geriatric healthcare support, organize social engagement activities, offer legal aid for senior citizens' rights, conduct digital literacy programs, and provide emotional support through counseling and companionship initiatives.",
    icon: "hand-heart",
    image: "/images/programs/senior-citizen.jpg",
    stats: [
      { label: "Seniors Supported", value: 2000, suffix: "+" },
      { label: "Health Checkups", value: 3500, suffix: "+" },
      { label: "Social Events", value: 60, suffix: "+" },
    ],
    achievements: [
      "Provided healthcare support to 2,000+ senior citizens",
      "Organized 60+ social and recreational events",
      "Conducted free health checkups for 3,500+ elderly",
      "Provided legal aid to 200+ senior citizens",
    ],
    futurePlans: [
      "Establish day-care centers for senior citizens",
      "Launch intergenerational mentorship program",
      "Create senior citizen helpline for emergency support",
    ],
  },
  {
    id: "disaster-relief",
    title: "Disaster Relief & Rehabilitation",
    shortDescription:
      "Providing immediate relief and long-term rehabilitation support during natural disasters and emergencies.",
    description:
      "When disasters strike, Sri Sweccha Foundation is among the first to respond. Our disaster relief programs include emergency food and water distribution, temporary shelter provision, medical aid deployment, livelihood restoration support, and long-term rehabilitation assistance. We also conduct disaster preparedness training to build community resilience.",
    icon: "shield-alert",
    image: "/images/programs/disaster-relief.jpg",
    stats: [
      { label: "Families Assisted", value: 3000, suffix: "+" },
      { label: "Relief Kits Distributed", value: 5000, suffix: "+" },
      { label: "Rescue Operations", value: 15, suffix: "+" },
    ],
    achievements: [
      "Provided relief to 3,000+ families during Telangana floods",
      "Distributed 5,000+ emergency relief kits",
      "Deployed medical teams during COVID-19 pandemic",
      "Rebuilt 50+ homes destroyed by natural disasters",
    ],
    futurePlans: [
      "Establish rapid response teams in all districts",
      "Build disaster-resilient community infrastructure",
      "Launch disaster preparedness training for 100 villages",
    ],
  },
  {
    id: "community-development",
    title: "Community Development",
    shortDescription:
      "Strengthening communities through infrastructure, governance, skill building, and social cohesion programs.",
    description:
      "Our community development initiatives take a holistic approach to building stronger, more resilient communities. We facilitate community infrastructure development, promote participatory governance, organize cultural events, conduct youth leadership programs, and support community-based organizations in their mission to drive positive social change.",
    icon: "building-2",
    image: "/images/programs/community.jpg",
    stats: [
      { label: "Communities Developed", value: 85, suffix: "+" },
      { label: "Youth Leaders Trained", value: 450, suffix: "+" },
      { label: "Community Projects", value: 65, suffix: "+" },
    ],
    achievements: [
      "Developed infrastructure in 85+ communities",
      "Trained 450+ youth leaders for community governance",
      "Completed 65+ community development projects",
      "Established 20+ community-based organizations",
    ],
    futurePlans: [
      "Launch model village program in 10 locations",
      "Establish community innovation hubs",
      "Create youth-led social enterprise incubator",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Lakshmi Devi",
    role: "Self-Help Group Member",
    location: "Warangal, Telangana",
    quote:
      "Sri Sweccha Foundation transformed my life. Through their women empowerment program, I learned tailoring skills and started my own business. Today, I support my family with pride and dignity.",
    avatar: "/images/testimonials/avatar-1.jpg",
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    role: "Scholarship Recipient",
    location: "Karimnagar, Telangana",
    quote:
      "I was about to drop out of school when Sri Sweccha Foundation stepped in with a scholarship. Now I'm pursuing engineering and dreaming of a bright future. They didn't just fund my education — they believed in me.",
    avatar: "/images/testimonials/avatar-2.jpg",
  },
  {
    id: "3",
    name: "Sujatha Reddy",
    role: "Community Health Worker",
    location: "Nalgonda, Telangana",
    quote:
      "The health camps organized by the foundation bring essential medical care to our village. Many women and children have received life-saving treatment thanks to their dedication.",
    avatar: "/images/testimonials/avatar-3.jpg",
  },
  {
    id: "4",
    name: "Mohammed Farhan",
    role: "Youth Volunteer",
    location: "Hyderabad, Telangana",
    quote:
      "Volunteering with Sri Sweccha Foundation has been the most rewarding experience of my life. The impact we create together is real, visible, and deeply meaningful.",
    avatar: "/images/testimonials/avatar-4.jpg",
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "1",
    title: "From Dropout to Digital Entrepreneur",
    summary:
      "How Priya, a school dropout, became a successful digital marketing professional through our skill development program.",
    content:
      "Priya was forced to drop out of school at 14 due to financial difficulties. When she joined our digital literacy program at 18, she discovered her passion for technology. After completing our advanced digital marketing course, she started freelancing and now earns ₹30,000 per month, supporting her entire family.",
    image: "/images/stories/story-1.jpg",
    category: "Education",
    beneficiary: "Priya Kumari",
    location: "Medak, Telangana",
  },
  {
    id: "2",
    title: "Clean Water Changes Everything",
    summary:
      "How our WASH program eliminated waterborne diseases in Mallampalli village.",
    content:
      "Mallampalli village suffered from severe waterborne diseases due to contaminated water sources. Our WASH team installed a community water purification system and conducted hygiene education programs. Within 6 months, waterborne illness cases dropped by 85%, and the village now has access to clean, safe drinking water.",
    image: "/images/stories/story-2.jpg",
    category: "WASH",
    beneficiary: "Mallampalli Village",
    location: "Nalgonda, Telangana",
  },
  {
    id: "3",
    title: "Women Leading Change",
    summary:
      "A self-help group of 15 women built a thriving handicrafts cooperative.",
    content:
      "What started as a small self-help group of 15 women in Jangaon has grown into a thriving handicrafts cooperative. With training and microfinance support from Sri Sweccha Foundation, these women now produce and sell traditional Telangana handicrafts, earning an average of ₹15,000 per month each.",
    image: "/images/stories/story-3.jpg",
    category: "Women Empowerment",
    beneficiary: "Jangaon Women's Cooperative",
    location: "Jangaon, Telangana",
  },
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2018",
    title: "Foundation Established",
    description:
      "Sri Sweccha Foundation was registered under the Telangana Societies Registration Act, 2001, with a vision to empower communities.",
  },
  {
    year: "2019",
    title: "First Programs Launched",
    description:
      "Launched education and women empowerment programs in 5 communities across Hyderabad and surrounding districts.",
  },
  {
    year: "2020",
    title: "COVID-19 Response",
    description:
      "Mobilized rapid relief operations, distributing food, medical supplies, and hygiene kits to 3,000+ families during the pandemic.",
  },
  {
    year: "2021",
    title: "Expanding Horizons",
    description:
      "Expanded operations to 6 districts, launched healthcare and WASH programs, and reached 10,000+ beneficiaries.",
  },
  {
    year: "2022",
    title: "Environmental Milestone",
    description:
      "Planted 25,000 trees, launched sustainable agriculture program, and established community composting centers.",
  },
  {
    year: "2023",
    title: "Digital Transformation",
    description:
      "Established 12 digital learning centers, trained 3,000+ women in digital skills, and launched online education platform.",
  },
  {
    year: "2024",
    title: "National Recognition",
    description:
      "Received national recognition for community development work, crossed 25,000 beneficiaries served milestone.",
  },
  {
    year: "2025",
    title: "Vision 2030 Launched",
    description:
      "Announced ambitious Vision 2030 plan to reach 100,000 beneficiaries and expand to all 33 districts of Telangana.",
  },
];

export const DONATION_TIERS: DonationTier[] = [
  {
    amount: 500,
    label: "Supporter",
    impact: "Provides hygiene kits for a family of four for one month",
  },
  {
    amount: 1000,
    label: "Champion",
    impact:
      "Supplies educational materials for 5 underprivileged children for a semester",
  },
  {
    amount: 2500,
    label: "Changemaker",
    impact:
      "Funds a complete community health awareness program in a village",
  },
  {
    amount: 5000,
    label: "Visionary",
    impact:
      "Supports comprehensive healthcare initiative including medicines and checkups for 50+ people",
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: "1", src: "/images/gallery/edu-1.jpg", alt: "Children learning in digital classroom", category: "Education", width: 600, height: 400 },
  { id: "2", src: "/images/gallery/health-1.jpg", alt: "Free health camp in rural village", category: "Healthcare", width: 600, height: 400 },
  { id: "3", src: "/images/gallery/env-1.jpg", alt: "Community tree plantation drive", category: "Environment", width: 600, height: 450 },
  { id: "4", src: "/images/gallery/women-1.jpg", alt: "Women's self-help group meeting", category: "Women Empowerment", width: 600, height: 400 },
  { id: "5", src: "/images/gallery/community-1.jpg", alt: "Community celebration event", category: "Community Events", width: 600, height: 350 },
  { id: "6", src: "/images/gallery/edu-2.jpg", alt: "Scholarship award ceremony", category: "Education", width: 600, height: 400 },
  { id: "7", src: "/images/gallery/health-2.jpg", alt: "Mobile medical unit visit", category: "Healthcare", width: 600, height: 450 },
  { id: "8", src: "/images/gallery/env-2.jpg", alt: "Clean-up drive at local lake", category: "Environment", width: 600, height: 400 },
  { id: "9", src: "/images/gallery/women-2.jpg", alt: "Women's skill training workshop", category: "Women Empowerment", width: 600, height: 400 },
  { id: "10", src: "/images/gallery/community-2.jpg", alt: "Youth leadership summit", category: "Community Events", width: 600, height: 450 },
  { id: "11", src: "/images/gallery/edu-3.jpg", alt: "Library book donation drive", category: "Education", width: 600, height: 400 },
  { id: "12", src: "/images/gallery/health-3.jpg", alt: "Mental health awareness session", category: "Healthcare", width: 600, height: 400 },
];

export const FOCUS_AREAS = [
  { title: "Education", icon: "graduation-cap", description: "Quality education and digital literacy for underprivileged children" },
  { title: "Healthcare", icon: "heart-pulse", description: "Accessible healthcare services and preventive health programs" },
  { title: "Women Empowerment", icon: "users", description: "Skill development, microfinance, and leadership for women" },
  { title: "Environment", icon: "trees", description: "Conservation, sustainability, and green community initiatives" },
  { title: "Community Development", icon: "building-2", description: "Infrastructure, governance, and social cohesion programs" },
  { title: "Disaster Relief", icon: "shield-alert", description: "Rapid emergency response and long-term rehabilitation" },
];

export const VOLUNTEER_BENEFITS = [
  { title: "Make Real Impact", description: "Work directly with communities and see the tangible difference your efforts make.", icon: "sparkles" },
  { title: "Gain Experience", description: "Develop valuable skills in project management, communication, and leadership.", icon: "briefcase" },
  { title: "Build Networks", description: "Connect with like-minded individuals, professionals, and changemakers.", icon: "network" },
  { title: "Certificate & Recognition", description: "Receive certificates, recommendations, and recognition for your contributions.", icon: "award" },
  { title: "Personal Growth", description: "Experience personal transformation through service and community engagement.", icon: "trending-up" },
  { title: "Flexible Opportunities", description: "Choose from various roles and schedules that fit your availability.", icon: "calendar" },
];
