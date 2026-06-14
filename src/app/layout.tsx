import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sriswecchafoundation.org"),
  title: {
    default: "Sri Sweccha Foundation | Empowering Communities, Transforming Lives",
    template: "%s | Sri Sweccha Foundation",
  },
  description:
    "Sri Sweccha Foundation is a non-profit NGO in Telangana, India, dedicated to community empowerment through education, healthcare, women empowerment, environmental sustainability, and social welfare.",
  keywords: [
    "Sri Sweccha Foundation",
    "NGO in Telangana",
    "NGO in India",
    "Women Empowerment NGO",
    "Education NGO",
    "Social Welfare Foundation",
    "Community Development NGO",
    "Environmental NGO",
    "Non-profit organization India",
    "Charitable trust Hyderabad",
  ],
  authors: [{ name: "Sri Sweccha Foundation" }],
  creator: "Sri Sweccha Foundation",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sriswecchafoundation.org",
    siteName: "Sri Sweccha Foundation",
    title: "Sri Sweccha Foundation | Empowering Communities, Transforming Lives",
    description:
      "Dedicated to empowering vulnerable communities through education, healthcare, women empowerment, and sustainable development in Telangana, India.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sri Sweccha Foundation - Empowering Communities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Sweccha Foundation | Empowering Communities, Transforming Lives",
    description:
      "Dedicated to empowering vulnerable communities through sustainable development in Telangana, India.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "Sri Sweccha Foundation",
              url: "https://sriswecchafoundation.org",
              logo: "https://sriswecchafoundation.org/logo.png",
              description:
                "A non-governmental, non-political, and non-profit organization dedicated to empowering vulnerable communities through sustainable development.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-98765-43210",
                contactType: "general",
                email: "info@sriswecchafoundation.org",
              },
              sameAs: [
                "https://facebook.com/sriswecchafoundation",
                "https://twitter.com/srisweccha",
                "https://instagram.com/sriswecchafoundation",
                "https://linkedin.com/company/sriswecchafoundation",
              ],
              foundingDate: "2018",
              areaServed: "Telangana, India",
              nonprofitStatus: "Registered under the Telangana Societies Registration Act, 2001",
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
