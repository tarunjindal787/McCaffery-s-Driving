import type { Metadata } from "next";
import { Unbounded, Inter, Quicksand } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import { localBusinessJsonLd, siteUrl } from "@/lib/structuredData";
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

// Friendlier, rounded display face used only on the homepage's new "warm
// direction" sections (see .font-warm-display in globals.css) — loaded
// alongside Unbounded rather than replacing it, so other routes are unaffected.
const warmDisplay = Quicksand({
  variable: "--font-warm-display-raw",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const title =
  "McCaffery's Driving School — Driving Lessons in Emu Plains & Penrith";
const description =
  "Learn with confidence. McCaffery's Driving School delivers real-world driving lessons across Emu Plains, Penrith and the Lower Mountains, NSW.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | McCaffery's Driving School",
  },
  description,
  keywords: [
    "driving lessons Emu Plains",
    "driving school Penrith",
    "driving instructor Lower Mountains NSW",
    "learner driver lessons NSW",
    "P plate test preparation Penrith",
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "McCaffery's Driving School",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${warmDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-paper pb-20 lg:pb-0">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
