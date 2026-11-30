import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Support Sexual Assault Services | Brainerd, MN Community Fundraiser",
  description:
    "Community fundraising campaign supporting Sexual Assault Services (SASMN) in Brainerd, Minnesota. Help keep critical 24/7 crisis support, advocacy, and healing services available for survivors in Crow Wing County and surrounding areas.",
  openGraph: {
    title: "Support Sexual Assault Services – Brainerd, MN",
    description:
      "Help raise $189,000 so Sexual Assault Services can continue providing free, confidential 24/7 support for survivors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
