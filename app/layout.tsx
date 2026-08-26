import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: {
    default: "Alex Rivera — Full-Stack Developer & Creative Technologist",
    template: "%s | Alex Rivera",
  },
  description:
    "Full-Stack Developer and Creative Technologist based in Los Angeles. Building fast, beautiful, and purposeful digital products.",
  openGraph: {
    title: "Alex Rivera — Full-Stack Developer & Creative Technologist",
    description:
      "Full-Stack Developer and Creative Technologist based in Los Angeles. Building fast, beautiful, and purposeful digital products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[var(--background)] text-[var(--foreground)] antialiased">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}