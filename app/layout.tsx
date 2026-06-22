import type { Metadata } from "next";
import "./globals.css";
import "./app1.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: {
    default: "Cancer Free Blockchain Powered Foundation",
    template: "%s | Cancer Free Blockchain Powered Foundation",
  },

  description:
    "A blockchain-powered foundation focused on transparency, innovation, cancer awareness, fundraising, and community impact.",

  keywords: [
    "Cancer Foundation",
    "Blockchain",
    "Web3",
    "Cancer Awareness",
    "Healthcare",
    "Donations",
    "Transparency",
    "NGO",
  ],

  authors: [{ name: "Cancer Free Blockchain Powered Foundation" }],

  creator: "Cancer Free Blockchain Powered Foundation",

  metadataBase: new URL(
    "https://cancerfreeblockchainpoweredfoundation.org"
  ),

  openGraph: {
    title: "Cancer Free Blockchain Powered Foundation",
    description:
      "Empowering transparency and impact through blockchain-powered healthcare initiatives.",
    url: "https://cancerfreeblockchainpoweredfoundation.org",
    siteName: "Cancer Free Blockchain Powered Foundation",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Cancer Free Blockchain Powered Foundation",
    description:
      "Empowering transparency and impact through blockchain-powered healthcare initiatives.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
