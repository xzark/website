import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { SectionHeader } from "@/components/site/section-header"

export function Transparency() {
  return (
    <section aria-labelledby="transparency-heading" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <SectionHeader
            eyebrow="Technology & engineering"
            headingId="transparency-heading"
            title={<>Sound engineering starts with <span className="font-serif font-normal italic">clear decisions.</span></>}
            description="We approach security as an engineering discipline: define the threat, make controls explicit, and evaluate them in the context of the system."
          />
        </div>
        <div className="flex flex-col gap-8 md:col-span-7 md:pt-2">
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">Security by design</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Identity, permissions, isolation, and data protection belong in system architecture and delivery workflows—not as assumptions added after deployment.
            </p>
          </div>
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">Privacy-aware systems</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Data access and use should be intentional. We prioritize clear boundaries, proportionate handling, and design choices teams can explain and maintain.
            </p>
          </div>
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">Evidence over assertion</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              xZark does not present certifications, customer deployments, audit results, or performance metrics without evidence. Public technical materials are available in the website repository.
            </p>
            <a href={siteConfig.sourceRepository} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary">
              Review the website source <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
