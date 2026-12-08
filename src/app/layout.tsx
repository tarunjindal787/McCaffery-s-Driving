import type { Metadata } from "next";
import { Unbounded, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import "./globals.css";

const display = Unbounded({
  variable: "--font-display-raw",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const body = Inter({
  variable: "--font-body-raw",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "McCaffery's Driving School — Emu Plains, Penrith & Lower Mountains",
    template: "%s | McCaffery's Driving School",
  },
  description:
    "Learn with confidence. McCaffery's Driving School delivers real-world driving lessons across Emu Plains, Penrith and the Lower Mountains, NSW.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-paper pb-20 lg:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
