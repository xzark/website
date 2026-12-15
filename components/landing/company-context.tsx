import { SectionHeader } from "@/components/site/section-header"

export function CompanyContext() {
  return (
    <section aria-labelledby="company-heading" className="border-b border-border/60 bg-card/30 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <SectionHeader
            eyebrow="What is xZark?"
            headingId="company-heading"
            title={<>An independent initiative for <span className="font-serif font-normal italic">more legible security.</span></>}
          />
        </div>
        <div className="flex flex-col gap-5 text-base leading-relaxed text-foreground/90 md:col-span-7 md:pt-8 md:text-lg">
          <p>
            xZark focuses on cybersecurity and privacy research for the systems people and organizations build and operate. Its long-term direction is to turn careful technical research into security approaches that are easier to inspect and reason about.
          </p>
          <p className="text-muted-foreground">
            The work is at an early stage. This site describes an area of research, not a catalog of services or a promise that a future capability is already available.
          </p>
          <div className="mt-3 border-t border-border/70 pt-5">
            <h3 id="audience-heading" className="text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground">Who it is for</h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/90">
              Organizations, technical teams, and potential collaborators interested in discussing security by design, privacy, and the engineering questions behind modern digital systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
