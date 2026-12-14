/**
 * Features — technical differentiators of the xZark platform.
 * 3x2 grid with icons, titles, and concise descriptions.
 */
import {
  Cpu,
  EyeOff,
  GitBranch,
  Globe,
  Layers,
  TerminalSquare,
} from "lucide-react"
import { SectionHeader } from "@/components/site/section-header"

const features = [
  {
    icon: Layers,
    title: "Zero Trust by design",
    description:
      "No request is trusted by default. Every interaction is authenticated, authorized, and encrypted — including internal traffic.",
  },
  {
    icon: Cpu,
    title: "Isolated hardware",
    description:
      "An isolation concept for sensitive workloads, with explicit and verifiable access boundaries.",
  },
  {
    icon: EyeOff,
    title: "Verifiable privacy",
    description:
      "We explore end-to-end encryption and models that give organizations greater control over their keys.",
  },
  {
    icon: Globe,
    title: "Regional sovereignty",
    description:
      "A concept for regional policies that help organizations define where their data can operate.",
  },
  {
    icon: TerminalSquare,
    title: "Programmable API-first",
    description:
      "An API-first architecture designed for modern stacks and evolving through research and development.",
  },
  {
    icon: GitBranch,
    title: "Immutable audit",
    description:
      "We research verifiable traceability models for security events without presenting future controls as available operations.",
  },
]

export function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className="relative border-b border-border/60 bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Engineering"
          title={<>Built by engineers, <br className="hidden md:block" /><span className="font-serif italic">for</span> engineers.</>}
          description="Every technical decision is public, auditable, and reproducible. No black boxes, no vague promises."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-border/60 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="relative bg-card p-7 transition-colors hover:bg-card/60"
                style={{ boxShadow: "0 0 0 1px var(--border)" }}
              >
                <div className="inline-flex size-9 items-center justify-center rounded-md border border-border/80 bg-background/60">
                  <Icon className="size-4 text-primary" />
                </div>
                <h3 className="mt-5 text-base font-medium tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
