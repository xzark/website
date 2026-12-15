
export const siteConfig = {
  name: "xZark",
  domain: "xzark.co",
  url: "https://xzark.co",
  tagline: "Cybersecurity & Privacy Infrastructure",
  description: "Cybersecurity and privacy infrastructure for modern digital systems.",
  email: "contact@xzark.co",
  twitter: "@xzark",
  github: "https://github.com/xzark",
  sourceRepository: "https://github.com/xzark/website",
  linkedin: "https://linkedin.com/company/xzarkinc",
  businessAddress: "[BUSINESS ADDRESS TO BE CONFIRMED]",
  locales: ["en"] as const,
  defaultLocale: "en" as const,
}

export const mainNav = [
  { label: "Security", href: "/security" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const

export const announcements = ["SECURITY INFRASTRUCTURE — CONCEPTS AND RESEARCH", "PRIVACY AND SECURITY BY DESIGN", "ZERO-TRUST ARCHITECTURE — CONTINUOUSLY EVOLVING"] as const
export const businessAddress = siteConfig.businessAddress
