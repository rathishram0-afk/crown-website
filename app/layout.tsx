import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CrownediaLoader } from "@/components/layout/CrownediaLoader";
import { CrownediaStarfield } from "@/components/ui/CrownediaStarfield";
import { INTRO_SEEN_SCRIPT } from "@/lib/utils/intro";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CROWNEDIA | Outdoor Advertising in Chennai",
    template: "%s | CROWNEDIA",
  },
  description:
    "YOUR BRAND. EVERYWHERE. Outdoor advertising across Chennai: hoardings, bus and bus shelter branding, auto panel branding, mobile van branding, traffic signage boards and newspaper inserts.",
  keywords: [
    "outdoor advertising Chennai",
    "hoarding advertising Chennai",
    "billboard advertising Chennai",
    "bus branding Chennai",
    "bus shelter advertising",
    "auto panel branding",
    "mobile van branding",
    "CROWNEDIA",
  ],
  openGraph: {
    title: "CROWNEDIA | Outdoor Advertising in Chennai",
    description:
      "Hoardings, transit branding, traffic signage and newspaper inserts across Chennai.",
    type: "website",
    locale: "en_IN",
    siteName: "CROWNEDIA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: INTRO_SEEN_SCRIPT may add data-intro-seen to <html> before hydration.
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SEEN_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#241A1E] antialiased">
        <CrownediaLoader />
        <CrownediaStarfield
          density="sparse"
          speed={30}
          className="fixed inset-0 z-[5] pointer-events-none"
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
