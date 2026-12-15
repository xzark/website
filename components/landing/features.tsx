import { SectionHeader } from "@/components/site/section-header"

const researchAreas = [
  {
    title: "Identity & access",
    question: "How can systems verify people and services without granting more access than they need?",
    direction: "Research into authentication, permissions, and access lifecycle. These are areas of study, not features of a released xZark product.",
  },
  {
    title: "Infrastructure & isolation",
    question: "How can digital workloads and networks be separated to limit unintended access?",
    direction: "Exploration of workload boundaries and network segmentation. No proprietary hardware or deployed infrastructure is being represented here.",
  },
  {
    title: "Privacy & data control",
    question: "How can sensitive data remain protected while its access and use stay understandable?",
    direction: "Study of cryptographic protections, key control, and traceable policies. No operational privacy service is currently offered.",
  },
]

export function Features() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-20 border-b border-border/60 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Research directions"
          headingId="approach-heading"
          title={<>Three questions. <span className="font-serif font-normal italic">No implied products.</span></>}
          description="xZark is exploring technical approaches to recurring security and privacy problems. Each direction below describes research intent, not an available capability."
        />

        <div className="mt-14 flex flex-col border-y border-border/70 md:flex-row">
          {researchAreas.map((area) => (
            <article key={area.title} className="flex flex-1 flex-col border-b border-border/70 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0 first:pt-7 last:pb-7 md:py-8">
              <p className="text-sm font-mono uppercase tracking-[0.12em] text-primary">Area under study</p>
              <h3 className="mt-5 text-2xl font-medium tracking-tight">{area.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-foreground/90">{area.question}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{area.direction}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
