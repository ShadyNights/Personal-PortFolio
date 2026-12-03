import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import CursorFX from "@/components/CursorFX";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Kashif Ansari — AI Systems Engineer",
    template: "%s — Kashif Ansari",
  },
  description:
    "Kashif Ansari is an AI Systems Engineer working across LLM pipelines, cybersecurity, backend architecture, and full-stack engineering.",
  applicationName: "Kashif Ansari — Engineering Portfolio",
  keywords: [
    "Kashif Ansari", "AI Systems Engineer", "AI ML Engineer", "Cybersecurity Engineer",
    "Backend Systems Architect", "FastAPI", "LLM pipelines", "NLP", "Zero Trust", "Full Stack Engineer",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  openGraph: {
    type: "website",
    title: "Kashif Ansari — AI Systems Engineer",
    description: "Intelligent systems, secure infrastructure, and full-stack engineering.",
    siteName: "Kashif Ansari — Engineering Portfolio",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashif Ansari — AI Systems Engineer",
    description: "Intelligent systems, secure infrastructure, and full-stack engineering.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090c0d",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        <CursorFX />
        {children}
      </body>
    </html>
  );
}
