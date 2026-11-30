import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Support Sexual Assault Services | Brainerd, MN Community Fundraiser",
  description:
    "Community fundraising campaign supporting Sexual Assault Services (SASMN) in Brainerd, Minnesota. Help keep critical 24/7 crisis support available for survivors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} min-h-screen antialiased bg-[#0f0a1f] text-white`}>
        {children}
      </body>
    </html>
  );
}
