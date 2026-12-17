import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingContact from "@/components/Home/FloatingContact";
import { school } from "@/data/school";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://banyantreeschool.co.in"),
  title: {
    default: `${school.name} | Learning, Growing, Thriving`,
    template: `%s | ${school.name}`,
  },
  description: school.description,
  applicationName: school.name,
  keywords: [
    "Banyan Tree School",
    "school admissions",
    "school education",
    "holistic learning",
  ],
  openGraph: {
    title: school.name,
    description: school.description,
    type: "website",
    url: "https://banyantreeschool.co.in",
    siteName: school.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfair.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
