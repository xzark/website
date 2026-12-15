import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section aria-labelledby="contact-heading" className="border-b border-border/60 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-end md:justify-between md:py-28 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-mono uppercase tracking-[0.16em] text-primary">Business inquiries</p>
          <h2 id="contact-heading" className="mt-5 text-balance text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl">
            Bring us a security challenge.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Tell us about your organization, the systems involved, and the outcome you need. We will review your inquiry and confirm whether xZark can support the requirement.
          </p>
        </div>
        <Button asChild size="lg" className="h-12 shrink-0 rounded-md bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90">
          <a href={`mailto:${siteConfig.email}?subject=Business%20inquiry`}>
            {siteConfig.email} <ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  )
}
