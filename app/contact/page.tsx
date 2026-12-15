import type { Metadata } from "next"
import { ArrowUpRight, Mail, Shield } from "lucide-react"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { PageHero } from "@/components/site/page-hero"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Contact xZark",
  description: "Contact xZark about cybersecurity, technology engineering, privacy, and business inquiries.",
  alternates: { canonical: "/contact" },
}

const channels = [
  { icon: Mail, title: "Business & general inquiries", description: "Share your organization’s requirement, the systems involved, and the type of discussion you are seeking.", subject: "Business inquiry" },
  { icon: Shield, title: "Security matters", description: "For a security-related inquiry, provide a concise description without including credentials, personal data, or sensitive exploit details.", subject: "Security inquiry" },
]

export default function ContactPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <PageHero
          eyebrow="Contact xZark"
          title={<>Start with the <span className="font-serif italic text-primary">right context.</span></>}
          description="Contact xZark about cybersecurity, privacy, or technology engineering. Include your organization, the challenge you are addressing, and the outcome you have in mind."
        />
        <section className="border-b border-border/60 bg-background py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">Direct contact</p>
                <h2 className="mt-4 text-3xl font-medium tracking-tight">One point of contact.</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Email is the direct channel for business inquiries and other messages. An inquiry does not establish an engagement or service commitment.</p>
                <a href={`mailto:${siteConfig.email}`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-base text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary">{siteConfig.email}<ArrowUpRight aria-hidden="true" className="size-4" /></a>
              </div>
              <div className="flex flex-col gap-4 md:col-span-7">
                {channels.map(({ icon: Icon, title, description, subject }) => <article key={title} className="border border-border/80 bg-card p-6 md:p-7"><div className="flex items-start gap-4"><div className="inline-flex size-9 shrink-0 items-center justify-center border border-border/80 bg-background/60"><Icon aria-hidden="true" className="size-4 text-primary" /></div><div><h3 className="text-base font-medium tracking-tight">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p><a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-foreground underline decoration-border underline-offset-4 hover:text-primary">Email xZark<ArrowUpRight aria-hidden="true" className="size-4" /></a></div></div></article>)}
                <p className="text-xs leading-relaxed text-muted-foreground">Please do not send passwords, private keys, production secrets, or information you are not authorized to share.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
