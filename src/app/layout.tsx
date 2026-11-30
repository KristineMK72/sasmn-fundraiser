import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Support Sexual Assault Services | Brainerd, MN Community Fundraiser",
  description:
    "Community fundraising campaign supporting Sexual Assault Services (SASMN) in Brainerd, Minnesota. Help keep critical 24/7 crisis support available for survivors.",
  openGraph: {
    title: "Support SASMN – Help keep 24/7 crisis support available",
    description:
      "Community fundraiser for Sexual Assault Services in the Brainerd Lakes area. Help close a $189,000 funding gap so survivors continue to have free, confidential support.",
    url: "https://sasmn-fundraiser.vercel.app",
    siteName: "Support SASMN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1280,
        height: 720,
        alt: "Support SASMN – Help keep 24/7 crisis support available for survivors",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Support SASMN – Help keep 24/7 crisis support available",
    description:
      "Community fundraiser for Sexual Assault Services in the Brainerd Lakes area.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen antialiased bg-[#0f0a1f] text-white`}>
        {children}
      </body>
    </html>
  );
}
