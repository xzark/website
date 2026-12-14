import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PageHero } from "@/components/site/page-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { Mail, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with xZark for general questions, security reports, press, or careers.",
}

const channels = [
  {
    icon: Shield,
    title: "Security",
    description: "Vulnerability reporting and bug bounty (PGP available).",
    contact: "security@xzark.co",
    responseTime: "Public channel",
  },
  {
    icon: Mail,
    title: "Press",
    description: "Releases, interviews, and media materials.",
    contact: "press@xzark.co",
    responseTime: "Public channel",
  },
]

/** Contact page — form and direct channels */
export default function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title={<>Let&apos;s <span className="font-serif italic text-primary">talk</span>.</>}
          description="Engineers talk to engineers. No generic SDRs, no scripts — just people who understand what you are building."
        />

        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              {/* Form */}
              <div className="md:col-span-7">
                <div className="rounded-xl border border-border/80 bg-card p-6 md:p-8">
                  <h2 className="text-2xl font-medium tracking-tight">
                    Send a message
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Choose the topic that fits best. Form submission will be connected to a backend in a future step.
                  </p>
                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </div>

              {/* Channels */}
              <div className="md:col-span-5">
                <h2 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
                  Direct channels
                </h2>
                <div className="mt-4 space-y-3">
                  {channels.map((c) => {
                    const Icon = c.icon
                    return (
                      <div
                        key={c.title}
                        className="rounded-lg border border-border/80 bg-card p-5 transition-colors hover:border-primary/40"
                      >
                        <div className="flex items-start gap-4">
                          <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border/80 bg-background/60">
                            <Icon className="size-4 text-primary" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <h3 className="text-base font-medium tracking-tight">
                                {c.title}
                              </h3>
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                                {c.responseTime}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {c.description}
                            </p>
                            <p className="mt-2 break-all font-mono text-xs text-foreground">
                              {c.contact}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
