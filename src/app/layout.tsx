import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./slides.css";

/* Brand fonts, served locally: Poppins for headlines, Inter for reading text. */
const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const inter = localFont({
  src: "../../public/fonts/inter-variable.ttf",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Purple Client Onboarding",
  description: "How we work together, from day one. Purple Hiring client onboarding.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
