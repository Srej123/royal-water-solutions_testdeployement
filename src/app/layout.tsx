import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Royal Water Solutions - RO, UV, UF Water Purifiers in Hyderabad | Pure Water, Healthy Life",
  description:
    "Hyderabad's most trusted water purifier company. RO, UV & UF water purifiers with free installation & 1-year warranty. Serving 50,000+ families for 19+ years. 3 stores in Toli Chowki, Kukatpally & Manikonda.",
  keywords: [
    "Royal Water Solutions",
    "Royal Enterprises",
    "water purifier Hyderabad",
    "RO water purifier",
    "UV water purifier",
    "UF water purifier",
    "water purifier Toli Chowki",
    "water purifier Kukatpally",
    "water purifier Manikonda",
    "RO purifier price Hyderabad",
    "best water purifier",
    "water purification",
    "RO service Hyderabad",
    "AMC water purifier",
    "alkaline water purifier",
    "TDS controller",
  ],
  authors: [{ name: "Royal Water Solutions" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Royal Water Solutions - Pure Water, Healthy Life",
    description:
      "Hyderabad's #1 water purifier company. RO, UV & UF purifiers with free installation. 19+ years, 50K+ families served.",
    type: "website",
    url: "https://royalwatersolutions.com",
    siteName: "Royal Water Solutions",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Water Solutions - Pure Water, Healthy Life",
    description:
      "Hyderabad's #1 water purifier company. Free installation, 1-year warranty, 24/7 support.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://royalwatersolutions.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://royalwatersolutions.com",
              name: "Royal Water Solutions",
              alternateName: "Royal Enterprises",
              description:
                "Hyderabad's most trusted water purifier company with RO, UV & UF purification systems.",
              url: "https://royalwatersolutions.com",
              telephone: "+91-7411591979",
              email: "info@royalenterprises.com",
              foundingDate: "2005",
              numberOfEmployees: {
                "@type": "QuantitativeValue",
                minValue: 10,
                maxValue: 50,
              },
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "Nasar Complex, Plot No 158, Surya Nagar, Toli Chowki",
                  addressLocality: "Hyderabad",
                  addressRegion: "Telangana",
                  postalCode: "500008",
                  addressCountry: "IN",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "Plno: 449, H No 2-233-407, HT Hill Marg, Opposite JNTU, Kukatpally",
                  addressLocality: "Hyderabad",
                  addressRegion: "Telangana",
                  postalCode: "500008",
                  addressCountry: "IN",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "1st Floor, 81284/Ou/226, Ou Colony, Shaikpet",
                  addressLocality: "Hyderabad",
                  addressRegion: "Telangana",
                  postalCode: "500081",
                  addressCountry: "IN",
                },
              ],
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
                ],
                opens: "09:00",
                closes: "20:00",
              },
              priceRange: "₹₹",
              image: "https://royalwatersolutions.com/logo.svg",
              sameAs: [
                "https://www.justdial.com/Hyderabad/Royal-Enterprises-Near-Lacno-Hills-Ou-Colony-Manikonda/040PXX40-XX40-191120104928-J5I6_BZDET",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} antialiased bg-background text-foreground`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
