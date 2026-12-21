import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono, Unbounded } from "next/font/google";
import { ScrollReveal } from "@ppaop/components/ui/ScrollReveal";
import { SITE } from "@ppaop/config/site";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const TITLE = `${SITE.name} | Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: `%s | ${SITE.handle} Portfolio`,
  },
  description: SITE.description,
  keywords: [
    SITE.name,
    SITE.handle,
    "Senior Frontend Developer",
    "Frontend Architecture",
    "Design Systems",
    "Software Engineer",
    "Bangkok",
    "Thailand",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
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
  alternates: { canonical: SITE.url },
  openGraph: {
    url: SITE.url,
    type: "website",
    siteName: `${SITE.handle} Portfolio`,
    title: TITLE,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The inline script below adds `js` before hydration.
      suppressHydrationWarning
      className={`${interTight.variable} ${unbounded.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        {/* Marks JS as available before first paint so reveal targets can
            start hidden without a flash. Without JS everything stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="bg-ink text-paper font-sans antialiased select-none">
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
