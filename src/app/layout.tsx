import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import type { Metadata } from "next";
import Analytics from "./analytics";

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
    "Shiva Maurya is a Full Stack Developer and AI Engineer specializing in Next.js, FastAPI, Machine Learning, and scalable real-time applications.",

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
        url: "/profile1.jpeg",
        width: 1200,
        height: 630,
        alt: "Shiva Maurya",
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
    images: ["/profile1.jpeg"],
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
          disableTransitionOnChange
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

