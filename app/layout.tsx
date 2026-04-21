import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

function getBaseUrl() {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicitUrl) {
    return explicitUrl.startsWith("http") ? explicitUrl : `https://${explicitUrl}`;
  }

  const vercelUrl =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_URL;

  if (vercelUrl) {
    return `https://${vercelUrl}`;
  }

  return "http://localhost:3000";
}

const metadataBase = new URL(getBaseUrl());

export const metadata: Metadata = {
  metadataBase,
  title: "Nika Aliaksandrava | Senior Software Test Engineer",
  description:
    "Premium engineering portfolio for Nika Aliaksandrava, showcasing automation systems, API validation, mobile testing, and scalable QA architecture.",
  keywords: [
    "Nika Aliaksandrava",
    "Senior Software Test Engineer",
    "QA Automation",
    "API Testing",
    "Mobile Automation",
    "CI/CD",
  ],
  openGraph: {
    title: "Nika Aliaksandrava | Senior Software Test Engineer",
    description:
      "Delivering reliable software through automation, API validation, and scalable QA systems.",
    type: "website",
    url: metadataBase,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nika Aliaksandrava | Senior Software Test Engineer",
    description:
      "Delivering reliable software through automation, API validation, and scalable QA systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
