import { SectionHeader } from "@/components/site/section-header"

export function CompanyContext() {
  return (
    <section aria-labelledby="company-heading" className="border-b border-border/60 bg-card/30 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <SectionHeader
            eyebrow="Company profile"
            headingId="company-heading"
            title={<>Independent technology for <span className="font-serif font-normal italic">a more secure digital world.</span></>}
          />
        </div>
        <div className="flex flex-col gap-5 text-base leading-relaxed text-foreground/90 md:col-span-7 md:pt-8 md:text-lg">
          <p>
            xZark is an independent technology company focused on cybersecurity, privacy, and secure engineering. Our work addresses how digital products and infrastructure are designed, built, and operated.
          </p>
          <p className="text-muted-foreground">
            We bring technical precision to complex security problems: making risks legible, access deliberate, and protective measures part of the engineering process.
          </p>
          <div className="mt-3 border-t border-border/70 pt-5">
            <h3 id="audience-heading" className="text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground">Who we work with</h3>
            <p className="mt-3 text-base leading-relaxed text-foreground/90">
              Organizations and technology teams responsible for digital products, applications, data, and infrastructure. Contact xZark to discuss a business requirement and determine whether our scope is a fit.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
