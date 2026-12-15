import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { SectionHeader } from "@/components/site/section-header"

export function Transparency() {
  return (
    <section aria-labelledby="transparency-heading" className="border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <SectionHeader
            eyebrow="Engineering & transparency"
            headingId="transparency-heading"
            title={<>Evidence should be <span className="font-serif font-normal italic">specific.</span></>}
            description="We distinguish public material from concepts still being explored."
          />
        </div>
        <div className="flex flex-col gap-8 md:col-span-7 md:pt-2">
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">What is publicly verifiable</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The public xZark repository contains the source code for this website. It is not a released security product, an infrastructure deployment, or evidence of an independent security assessment.
            </p>
            <a href={siteConfig.sourceRepository} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary">
              Review the public website repository <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">What this site does not claim</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              No product availability, customer deployments, certifications, audit results, or operational security metrics are presented. The site also does not publish a founder biography or team credentials, so none are implied.
            </p>
          </div>
          <div className="border-t border-border/70 pt-5">
            <h3 className="text-xl font-medium tracking-tight">Current engineering status</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The principles described here are research directions. Technical documentation and results will be linked when there is specific material to verify.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
