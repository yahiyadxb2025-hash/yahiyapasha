import "./globals.css";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { FloatingLanguageSwitcher } from "@/components/FloatingLanguageSwitcher";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://yahiyapasha.com"),
  title: {
    default: "Yahiyapasha.com — Official Digital Repository of Hazrat Yahiya Pasha RH",
    template: "%s — Yahiyapasha.com",
  },
  description:
    "A sacred digital archive preserving the life, teachings, legacy, and spiritual guidance of Hazrat Syed Mohammed Yahiya Pasha RH.",
  keywords: [
    "Yahiya Pasha",
    "Hazrat Syed Mohammed Yahiya Pasha",
    "Irshadat",
    "Urs",
    "Dargah",
    "Spiritual legacy",
  ],
  openGraph: {
    title: "Yahiyapasha.com — Official Digital Repository",
    description:
      "Preserving the life, teachings, and legacy of Hazrat Syed Mohammed Yahiya Pasha RH.",
    type: "website",
    locale: "en",
  },
};

export const viewport = {
  themeColor: "#051f18",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <LanguageProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingLanguageSwitcher />
        </LanguageProvider>
      </body>
    </html>
  );
}
