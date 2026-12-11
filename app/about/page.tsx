import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { CTA } from "@/components/landing/cta"

export const metadata: Metadata = {
  title: "About",
  description: "xZark's mission and principles.",
}

const principles = [
  { n: "01", title: "Security as a product", description: "We treat security as part of the design, not as a layer added later." },
  { n: "02", title: "Verifiable privacy", description: "We prefer explicit controls, clear documentation, and hypotheses that can be evaluated." },
  { n: "03", title: "Transparent engineering", description: "Architectural decisions and limits should be understandable to those who build and operate systems." },
  { n: "04", title: "Secure default", description: "Good security choices should be the natural path, with lower operational complexity." },
]

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="About xZark"
          title={<>Security infrastructure with <span className="font-serif italic text-primary">clarity</span>.</>}
          description="xZark is an independent initiative dedicated to cybersecurity and privacy research for modern digital systems."
        />
        <section className="border-b border-border/60 bg-background py-20 md:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-10 md:grid-cols-12"><div className="md:col-span-4"><SectionHeader eyebrow="Manifesto" title={<>Our <span className="font-serif italic">mission</span>.</>} /></div><div className="md:col-span-8"><div className="space-y-6 text-pretty text-base leading-relaxed text-foreground/90 md:text-lg"><p>Cybersecurity does not have to be a set of promises that are hard to evaluate. It can be an engineering discipline, with explicit choices and known limits.</p><p>xZark investigates this idea through technical research on identity, protection, secrets, infrastructure, and networks.</p><p>We share concepts and confirmed results, without turning hypotheses into guarantees.</p></div></div></div></div></section>
        <section className="border-b border-border/60 bg-background py-20 md:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeader eyebrow="Principles" title={<>Four rules. <span className="font-serif italic">No shortcuts</span>.</>} /><div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border/60 md:grid-cols-2">{principles.map((p) => <div key={p.n} className="bg-card p-7 md:p-9" style={{ boxShadow: "0 0 0 1px var(--border)" }}><span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary">{p.n}</span><h3 className="mt-4 text-2xl font-medium tracking-tight">{p.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p></div>)}</div></div></section>
        <CTA />
      </main>
      <Footer />
    </>
  )
}
