import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import ScrollWake from "@/components/ui/scroll-wake";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/profile.jpg",
    shortcut: "/profile.jpg",
    apple: "/profile.jpg",
  },
  keywords: [
    "Web Developer",
    "Full Stack Developer",
    "NestJS",
    "Express.js",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "Prisma",
    "PostgreSQL",
    "MongoDB",
    "Laravel",
    "PHP",
    "Node.js",
    "Ubuntu Linux",
    "TailwindCSS",
    "UI/UX Design",
    "Wai Yan Ko Ko",
    "Portfolio",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: `${SITE_NAME} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  sameAs: [
    "https://www.linkedin.com/in/wai-yan-ko-ko-66a739284/",
    "https://github.com/zeru28112001",
    "https://www.facebook.com/zeru.11",
  ],
  jobTitle: "Full Stack Developer",
  description: SITE_DESCRIPTION,
  knowsAbout: [
    "NestJS",
    "Express.js",
    "Next.js",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
    "Node.js",
    "PHP",
    "Laravel",
    "Socket.IO",
    "Ubuntu Linux",
    "UI/UX",
  ],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "BTEC / Pearson, NCC Education",
      description: "Level 4 & 5 Diploma in Computing (Completed July 2026)",
    },
    {
      "@type": "EducationalOrganization",
      name: "Mandalar University",
      description: "BSc Physics",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${SITE_NAME} Portfolio`,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  author: { "@type": "Person", name: SITE_NAME },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <ScrollWake />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
