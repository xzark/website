import type { Metadata } from "next"

export const legalPublicationConfig = {
  lastUpdated: "2026-12-15",
} as const

export function legalMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { type: "article", locale: "en_US", url: `https://xzark.co${path}`, siteName: "xZark", title: `${title} — xZark`, description },
  }
}
