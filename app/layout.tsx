import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import { CookieAnalytics, CookieConsentBanner } from "@/components/legal/cookie-consent"
import "./globals.css"

// Fonts — Geist Sans (UI), Geist Mono (code/accents), Instrument Serif (editorial accents)
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

// Global metadata — optimized and defensive for SEO
export const metadata: Metadata = {
  metadataBase: new URL("https://xzark.co"),
  title: {
    default: "xZark — Cybersecurity & Privacy Infrastructure",
    template: "%s — xZark",
  },
  description:
    "Cybersecurity and privacy infrastructure for modern digital systems. Authentication, application protection, and security engineering in continuous evolution.",
  keywords: [
    "cybersecurity",
    "privacy",
    "zero trust",
    "infrastructure",
  ],
  authors: [{ name: "xZark" }],
  creator: "xZark",
  publisher: "xZark",
  generator: "xZark Platform",
  applicationName: "xZark",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xzark.co",
    siteName: "xZark",
    title: "xZark — Cybersecurity & Privacy Infrastructure",
    description:
      "Research in cybersecurity and privacy for modern digital systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "xZark — Cybersecurity & Privacy Infrastructure",
    description:
      "Research in cybersecurity and privacy for modern digital systems.",
  },
  // Robots — defensive; sensitive areas are kept out of the index (configured in robots.ts)
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  category: "technology",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased min-h-screen bg-background text-foreground selection:bg-primary/30">
        {children}
        <CookieConsentBanner />
        <CookieAnalytics />
      </body>
    </html>
  )
}
