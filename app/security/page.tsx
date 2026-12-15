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
  title: "Cybersecurity & Engineering",
  description: "xZark's approach to application security, identity and access, infrastructure protection, and privacy-aware engineering.",
  alternates: { canonical: "/security" },
}

const layers = [
  { title: "Identity & access", items: ["Authentication and authorization", "Least-privilege access", "Service identity and lifecycle", "Explicit access policies"] },
  { title: "Applications", items: ["Threat-informed design", "Secure development practices", "Interface and API protection", "Risk reduction across delivery"] },
  { title: "Infrastructure", items: ["Workload isolation", "Network boundaries", "Environment separation", "Controlled administrative access"] },
  { title: "Data & privacy", items: ["Data minimization", "Protection in transit and at rest", "Key and permission boundaries", "Purposeful data access"] },
]

export default function SecurityPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="Cybersecurity & engineering"
          title={<>Security across the <span className="font-serif italic text-primary">full system.</span></>}
          description="xZark focuses on the connected decisions that shape digital security—from application design and identity to infrastructure, data, and privacy."
        />
        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Technical focus" title={<>Controls that start with <span className="font-serif italic">context.</span></>} description="Security architecture brings people, applications, workloads, and data into one considered view. These are xZark's technical focus areas; the scope and availability of any engagement are confirmed directly." />
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-border/60 md:grid-cols-2">
              {layers.map((layer) => (
                <article key={layer.title} className="bg-card p-7 md:p-9" style={{ boxShadow: "0 0 0 1px var(--border)" }}>
                  <div className="inline-flex size-9 items-center justify-center rounded-md border border-border/80 bg-background/60"><Lock aria-hidden="true" className="size-4 text-primary" /></div>
                  <h3 className="mt-5 text-xl font-medium tracking-tight">{layer.title}</h3>
                  <ul className="mt-5 flex flex-col gap-2.5">{layer.items.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" /><span>{item}</span></li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5"><SectionHeader eyebrow="How we work" title={<>Make the risk <span className="font-serif italic">understandable.</span></>} description="Effective engineering begins with the system, its threat context, and the requirements it must meet." /></div>
              <div className="md:col-span-7"><div className="border border-border/60 bg-card p-7 md:p-9"><p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">Engineering approach</p><p className="mt-4 text-2xl font-medium tracking-tight">Define. Design. Verify.</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Clarify the security objective, make trust boundaries explicit, and evaluate controls against the architecture and operating context. No certification, assessment result, or security guarantee is implied.</p><Link href="/contact" className="mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground transition-colors hover:text-primary">Discuss a requirement <ArrowUpRight aria-hidden="true" className="size-4" /></Link></div></div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  )
}
