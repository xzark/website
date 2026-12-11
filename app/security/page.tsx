import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Check, Lock } from "lucide-react"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeader } from "@/components/site/section-header"
import { CTA } from "@/components/landing/cta"

export const metadata: Metadata = {
  title: "Security",
  description: "xZark's security principles and concepts.",
}

const layers = [
  { title: "Identity layer", items: ["Strong authentication", "Least-privilege principle", "Sessions with explicit lifecycle", "Granular revocation"] },
  { title: "Network layer", items: ["Authenticated communication", "Workload segmentation", "Traffic policies", "Protection of public interfaces"] },
  { title: "Data layer", items: ["Encryption in transit and at rest", "Key management", "Environment separation", "Data access controls"] },
  { title: "Operational layer", items: ["Controlled administrative access", "Traceable security events", "Planned backups and recovery", "Continuous control review"] },
]

/** Security page — principles and conceptual architecture, without unverified metrics or certifications. */
export default function SecurityPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="Security principles"
          title={<>Defense in <span className="font-serif italic text-primary">depth</span>.</>}
          description="xZark explores a security approach based on identity, segmentation, cryptography, and verifiable controls. This page presents concepts, not certifications or operational metrics."
        />

        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Architecture" title={<>Four <span className="font-serif italic">layers</span> of control.</>} description="A conceptual architecture to reduce implicit trust and make security decisions explicit." />
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border/60 md:grid-cols-2">
              {layers.map((layer) => (
                <div key={layer.title} className="bg-card p-7 md:p-9" style={{ boxShadow: "0 0 0 1px var(--border)" }}>
                  <div className="inline-flex size-9 items-center justify-center rounded-md border border-border/80 bg-background/60"><Lock className="size-4 text-primary" /></div>
                  <h3 className="mt-5 text-xl font-medium tracking-tight">{layer.title}</h3>
                  <ul className="mt-5 space-y-2.5">
                    {layer.items.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90"><Check className="mt-0.5 size-4 shrink-0 text-primary" /><span>{item}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5"><SectionHeader eyebrow="Transparency" title={<>Security as a <span className="font-serif italic">process</span>.</>} description="We document decisions, limits, and hypotheses as products evolve. To talk about security or report an issue, get in touch." /></div>
              <div className="md:col-span-7"><div className="border border-border/60 bg-card p-7 md:p-9"><p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">Current status</p><p className="mt-4 text-2xl font-medium tracking-tight">Research and development</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">xZark products presented on this site are concepts and development efforts. Availability details will be published once confirmed.</p><Link href="/contact" className="mt-7 inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary">Talk to xZark <ArrowUpRight className="size-4" /></Link></div></div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  )
}
