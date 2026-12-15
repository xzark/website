import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export function Hero() {
  return (
    <section aria-labelledby="home-heading" className="border-b border-border/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-12 md:items-end md:py-28 lg:px-8 lg:py-36">
        <div className="md:col-span-8">
          <p className="flex items-center gap-3 text-sm font-mono uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-px w-8 bg-primary" />
            Independent cybersecurity &amp; privacy research
          </p>
          <h1 id="home-heading" className="mt-8 max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Security should be designed to be <span className="font-serif font-normal italic text-primary">understood.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            xZark is an independent initiative researching cybersecurity and privacy for modern digital systems. The work is in research and development; no production security products are currently offered.
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 rounded-md bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90">
              <a href={`mailto:${siteConfig.email}`}>
                Contact xZark <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12 rounded-md px-5 text-sm text-foreground hover:bg-accent/40">
              <Link href="#approach">
                Explore our approach <ArrowDown data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>

        <aside aria-label="Current development status" className="border-t border-border/70 pt-5 md:col-span-4 md:pb-2">
          <p className="text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground">Current stage</p>
          <p className="mt-3 text-xl font-medium tracking-tight">Research &amp; development</p>
          <dl className="mt-7 flex flex-col">
            <div className="flex items-start justify-between gap-4 border-t border-border/60 py-3">
              <dt className="text-sm text-muted-foreground">Available today</dt>
              <dd className="text-right text-sm text-foreground">Research initiative</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-t border-border/60 py-3">
              <dt className="text-sm text-muted-foreground">Released products</dt>
              <dd className="text-right text-sm text-foreground">None announced</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-y border-border/60 py-3">
              <dt className="text-sm text-muted-foreground">Public repository</dt>
              <dd className="text-right text-sm">
                <a className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary" href={siteConfig.sourceRepository} target="_blank" rel="noreferrer">
                  Website source
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
