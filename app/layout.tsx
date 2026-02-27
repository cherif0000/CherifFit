import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"
import { StoreProvider } from "@/contexts/store-context"
import { Header } from "@/components/header"
import { WhatsAppButton } from "@/components/whatsapp-button"

import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google"

const geist = Geist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-geist",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-geist-mono",
})

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-source-serif-4",
})

export const metadata: Metadata = {
  title: "CherifFit - Salle de Sport a Dakar | Musculation, Boxe & Karate",
  description:
    "Salle de sport CherifFit a Dakar : +100 equipements de musculation, cours de boxe et karate, coachs certifies. Boutique de supplements fitness. Ouvert 7j/7.",
  keywords: [
    "salle de sport",
    "salle de sport Dakar",
    "gym Dakar",
    "musculation",
    "fitness",
    "boxe",
    "karate",
    "cheriffit",
    "coach sportif",
    "equipement fitness",
    "supplements fitness",
    "proteine",
    "creatine",
  ],
  authors: [{ name: "CherifFit" }],
  openGraph: {
    title: "CherifFit - Salle de Sport a Dakar",
    description:
      "Votre salle de sport complete avec musculation, boxe et karate. Plus de 100 equipements et coachs certifies.",
    type: "website",
    locale: "fr_FR",
    siteName: "CherifFit",
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/images/logo.jpeg", type: "image/jpeg" }],
    apple: "/images/logo.jpeg",
  },
  verification: {
    google: "9fp-szs5b7n4Nyxg3WLcpve6hMHkCmy1O4LVxEVNUfg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              name: "CherifFit",
              description: "Salle de sport complete avec musculation, boxe et karate",
              telephone: "+221709465202",
              address: {
                "@type": "PostalAddress",
                addressCountry: "SN",
                addressLocality: "Dakar",
              },
              openingHours: "Mo-Su 07:00-23:00",
              priceRange: "$$",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Musculation",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cours de Boxe",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cours de Karate",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} ${sourceSerif4.variable} font-sans antialiased`}>
        <StoreProvider>
          <Header />
          {children}
          <WhatsAppButton />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  )
}
