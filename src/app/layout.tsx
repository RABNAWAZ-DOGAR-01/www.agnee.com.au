import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agnee Funeral Services | Indian & Hindu Cremation Funerals Sydney",
  description:
    "Compassionate Indian funeral services in Sydney. Agnee Funeral Services, led by Jainesh Jogia JP, specialises in cremation funerals for Fiji Indian, Hindu, Sikh, Jain, Gujarati, Tamil and Sri Lankan communities. Available 24/7. Call 0466 132 000.",
  keywords: [
    "Indian funeral services Sydney",
    "Hindu cremation Sydney",
    "Fiji Indian funeral director",
    "Sikh funeral Sydney",
    "Jain funeral services",
    "Tamil funeral Sydney",
    "same day ashes",
    "repatriation funeral services",
  ],
  openGraph: {
    title: "Agnee Funeral Services | Indian & Hindu Cremation Funerals Sydney",
    description:
      "Dedicated experts in cremation funerals for Fiji Indians, Hindus, Sikhs, Jains, and all Indian communities. Available 24/7, Sydney wide.",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
