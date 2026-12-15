import { SectionHeader } from "@/components/site/section-header"

const focusAreas = [
  {
    title: "Application security",
    question: "How can teams identify and reduce security risk across the software lifecycle?",
    direction: "Security-aware design and engineering for applications, interfaces, and the systems that support them.",
  },
  {
    title: "Identity & access",
    question: "How should people, services, and workloads receive only the access they need?",
    direction: "Clear authentication, authorization, least-privilege policies, and accountable access decisions.",
  },
  {
    title: "Infrastructure & privacy",
    question: "How can infrastructure protect sensitive workloads and data without obscuring how controls work?",
    direction: "Security architecture, isolation, data protection, and privacy-conscious system design.",
  },
]

export function Features() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="scroll-mt-20 border-b border-border/60 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Areas of work"
          headingId="approach-heading"
          title={<>A clear scope. <span className="font-serif font-normal italic">A disciplined approach.</span></>}
          description="xZark focuses on practical security and privacy challenges across software and infrastructure. Engagement scope and availability are confirmed directly for each inquiry."
        />

        <div className="mt-14 flex flex-col border-y border-border/70 md:flex-row">
          {focusAreas.map((area) => (
            <article key={area.title} className="flex flex-1 flex-col border-b border-border/70 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0 first:pt-7 last:pb-7 md:py-8">
              <p className="text-sm font-mono uppercase tracking-[0.12em] text-primary">Specialization</p>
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
