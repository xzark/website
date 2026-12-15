import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import { CookieAnalytics, CookieConsentBanner } from "@/components/legal/cookie-consent"
import { siteConfig } from "@/lib/site-config"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "xZark — Cybersecurity, Privacy & Technology", template: "%s — xZark" },
  description: siteConfig.description,
  keywords: ["cybersecurity", "security engineering", "application security", "privacy engineering", "identity and access", "infrastructure security"],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: { type: "website", locale: "en_US", url: siteConfig.url, siteName: siteConfig.name, title: "xZark — Cybersecurity, Privacy & Technology", description: siteConfig.description },
  twitter: { card: "summary_large_image", title: "xZark — Cybersecurity, Privacy & Technology", description: siteConfig.description },
  robots: { index: true, follow: true, nocache: false, googleBot: { index: true, follow: true, noimageindex: false, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground selection:bg-primary/30">
        {children}
        <CookieConsentBanner />
        <CookieAnalytics />
      </body>
    </html>
  )
}
