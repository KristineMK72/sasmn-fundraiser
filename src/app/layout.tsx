import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Support Sexual Assault Services | Brainerd, MN Community Fundraiser",
  description:
    "Community fundraising campaign supporting Sexual Assault Services (SASMN) in Brainerd, Minnesota. Help keep critical 24/7 crisis support, advocacy, and healing services available for survivors.",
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
