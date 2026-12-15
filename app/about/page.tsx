import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { CTA } from "@/components/landing/cta"

export const metadata: Metadata = {
  title: "About xZark",
  description: "Learn about xZark, an independent technology company focused on cybersecurity, privacy, and secure engineering.",
  alternates: { canonical: "/about" },
}

const principles = [
  { title: "Security by design", description: "Address security in architecture and implementation, not as an afterthought." },
  { title: "Privacy with purpose", description: "Make data use, access, and protection deliberate and proportionate." },
  { title: "Technical precision", description: "Ground decisions in the system context, explicit assumptions, and clear trade-offs." },
  { title: "Accountable engineering", description: "Build controls that teams can understand, operate, and maintain." },
]

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="About xZark"
          title={<>Independent technology. <span className="font-serif italic text-primary">Security by design.</span></>}
          description="xZark is an independent technology company focused on cybersecurity, privacy, and secure engineering for digital products and infrastructure."
        />
        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4"><SectionHeader eyebrow="Company profile" title={<>Our role in a <span className="font-serif italic">connected world.</span></>} /></div>
              <div className="flex flex-col gap-6 text-pretty text-base leading-relaxed text-foreground/90 md:col-span-8 md:text-lg">
                <p>Digital services rely on layers of software, identity, data, and infrastructure. Each layer creates security and privacy decisions that affect how organizations build and operate technology.</p>
                <p>xZark works in this space, bringing a security-conscious engineering perspective to system architecture, application security, access, infrastructure, and data protection.</p>
                <p className="text-muted-foreground">We engage with organizations and technology teams to understand their requirements and establish a clear scope for any proposed work. Availability and terms are confirmed directly for each engagement.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Principles" title={<>The standards behind <span className="font-serif italic">our work.</span></>} />
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border/60 md:grid-cols-2">
              {principles.map((principle) => <article key={principle.title} className="bg-card p-7 md:p-9" style={{ boxShadow: "0 0 0 1px var(--border)" }}><h3 className="text-xl font-medium tracking-tight">{principle.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{principle.description}</p></article>)}
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  )
}
