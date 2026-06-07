import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mene Ngopi | Coffee Shop & Cafe Favorit di Cirebon",
  description:
    "Nikmati pengalaman ngopi terbaik di Mene Ngopi Cirebon dengan kopi berkualitas, suasana nyaman, WiFi gratis, dan menu favorit untuk semua kalangan.",
  keywords: "mene ngopi, cafe cirebon, coffee shop cirebon, tempat nongkrong cirebon, kopi cirebon",
  openGraph: {
    title: "Mene Ngopi | Coffee Shop & Cafe Favorit di Cirebon",
    description: "Nikmati pengalaman ngopi terbaik di Mene Ngopi Cirebon.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mene Ngopi | Coffee Shop Cirebon",
    description: "Nikmati pengalaman ngopi terbaik di Mene Ngopi Cirebon.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Mene Ngopi",
  telephone: "+6289536448004",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Pangeran Walangsungsang No.25",
    addressLocality: "Ciledug",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  openingHours: "Mo-Su 10:30-23:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${dmSans.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="bg-[#F8F9FA] dark:bg-[#111827] text-gray-900 dark:text-gray-100 overflow-x-hidden transition-colors duration-300 font-sans">
        {children}
      </body>
    </html>
  );
}
