import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import type { Metadata } from "next";
import Analytics from "./analytics";

const shareImage = {
  url: "https://www.shivamaurya.in/shiva-mumbai.jpg",
  alt: "Shiva Maurya, Full-Stack Developer & AI Engineer, above the Mumbai skyline at dusk",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shivamaurya.in"),

  alternates: {
    canonical: "https://shivamaurya.in",
  },
  title: {
    default: "Shiva Maurya | Full Stack Developer & AI Engineer",
    template: "%s | Shiva Maurya",
  },

  description:
    "Shiva Maurya is a full-stack developer and AI engineer in Mumbai. Explore his freelance ERP work, AI dashboards, online storefronts and real-time apps.",

  keywords: [
    "Shiva Maurya",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js Developer",
    "FastAPI Developer",
    "Machine Learning Engineer",
    "React Developer",
    "Portfolio",
  ],

  authors: [{ name: "Shiva Maurya" }],
  creator: "Shiva Maurya",

  /* Google Search Console Verification */
  verification: {
    google: "hnBrxWt8yxOYPpmL9phrnafil1PuppbzS5_aJ_y9a3k",
  },

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "Shiva Maurya | Full Stack Developer & AI Engineer",
    description:
      "Portfolio of Shiva Maurya showcasing AI, Full-Stack and Machine Learning projects.",
    url: "https://shivamaurya.in",
    siteName: "Shiva Maurya Portfolio",
    images: [
      {
        ...shareImage,
        type: "image/jpeg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shiva Maurya | Full Stack Developer",
    description:
      "Portfolio of Shiva Maurya showcasing AI and Full Stack projects.",
    images: [shareImage],
    creator: "@themauryashiva",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shiva Maurya",
    url: "https://shivamaurya.in",
    image: "https://shivamaurya.in/profile1.jpeg",
    jobTitle: "Full Stack Developer & AI Engineer",
    description:
      "Full Stack Developer specializing in Next.js, FastAPI, AI and Machine Learning applications.",
    sameAs: [
      "https://github.com/mauryashiva",
      "https://www.linkedin.com/in/mauryashiva",
      "https://x.com/themauryashiva",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {/* Main content wrapper */}
          <main className="flex-1">{children}</main>

          {/* Render Google Analytics */}
          <Analytics />

          {/* Google Structured Data (JSON-LD) */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personSchema),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
