export const siteConfig = {
  name: "xZark",
  domain: "xzark.co",
  url: "https://xzark.co",
  tagline: "Cybersecurity, privacy & technology engineering",
  description: "An independent technology company focused on cybersecurity, privacy, and secure engineering for digital products and infrastructure.",
  email: "contact@xzark.co",
  twitter: "@xzark",
  github: "https://github.com/xzark",
  sourceRepository: "https://github.com/xzark/website",
  linkedin: "https://linkedin.com/company/xzarkinc",
  locales: ["en"] as const,
  defaultLocale: "en" as const,
}

export const mainNav = [
  { label: "Security", href: "/security" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const

export const announcements = ["CYBERSECURITY & TECHNOLOGY ENGINEERING", "PRIVACY-AWARE SYSTEM DESIGN", "INDEPENDENT SECURITY SPECIALIZATION"] as const
