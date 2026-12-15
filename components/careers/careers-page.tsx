import Link from "next/link"
import { ArrowUpRight, BriefcaseBusiness, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export function CareersPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60 py-20 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.25)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">Careers at xZark</p>
          <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="max-w-4xl text-balance text-5xl font-light tracking-[-0.04em] text-foreground sm:text-6xl md:text-7xl">Engineering security with <span className="font-serif italic text-primary">purpose.</span></h1>
              <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">xZark’s work sits at the intersection of cybersecurity, privacy, and technology engineering. We publish opportunities here when a role is open for applications.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="rounded-md"><Link href="#openings">Open positions</Link></Button>
                <Button asChild variant="ghost" className="rounded-md"><a href={`mailto:${siteConfig.email}?subject=Careers%20inquiry`}>Careers inquiry <ArrowUpRight data-icon="inline-end" /></a></Button>
              </div>
            </div>
            <div className="border-l border-border/70 pl-5 md:col-span-4 md:mb-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Our disciplines</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">Security engineering, application security, identity, infrastructure, and privacy-aware systems.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="openings" className="scroll-mt-8 border-b border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary">Opportunities</p>
            <h2 className="mt-4 text-3xl font-light tracking-tight">Open <span className="font-serif italic">positions.</span></h2>
            <div className="mt-8 border border-border/70 bg-card/30 p-7 md:p-9">
              <BriefcaseBusiness aria-hidden="true" className="size-5 text-primary" />
              <h3 className="mt-5 text-xl font-medium tracking-tight">No vacancies are listed at this time.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">When a position is open, this page will provide its responsibilities, requirements, location, and application process. For a careers inquiry, email xZark directly.</p>
              <Button asChild variant="outline" className="mt-6 rounded-md"><a href={`mailto:${siteConfig.email}?subject=Careers%20inquiry`}>Contact xZark <Mail data-icon="inline-end" /></a></Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
