import "./globals.css";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { GUIDE_CONFIG } from "@/data/jodhpur";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${GUIDE_CONFIG.brandName} — Private Local Tour Guide in Jodhpur, Rajasthan`,
  description:
    "Discover Mehrangarh Fort, Brahmpuri's Blue City lanes, Toorji Ka Jhalra stepwell, Sardar Market, and Thar Desert dunes with an authentic private Jodhpur local guide.",
  keywords: [
    "Jodhpur tour guide",
    "Blue City walking tour",
    "Mehrangarh Fort private guide",
    "Thar Desert safari Jodhpur",
    "Bishnoi village tour",
    "Rajasthan private guide",
  ],
  openGraph: {
    title: `${GUIDE_CONFIG.brandName} — Private Local Tour Guide in Jodhpur`,
    description:
      "Tailored heritage walks, fort stories, spice bazaars, and Thar Desert sunset safaris in Jodhpur, Rajasthan.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-marigold-soft selection:text-indigo-deep">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-indigo-deep px-4 py-2 text-sm font-semibold text-sandstone-50 shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
