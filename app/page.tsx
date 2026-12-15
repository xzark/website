import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { CTA } from "@/components/landing/cta"
import { CompanyContext } from "@/components/landing/company-context"
import { Transparency } from "@/components/landing/transparency"

/**
 * xZark landing page
 * Composition: announcements, navigation, editorial hero, technical principles, and CTA.
 */
export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <CompanyContext />
        <Features />
        <Transparency />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
