"use client"

import { isValidElement, useMemo, useState, type ReactNode } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"

const categories = [
  { title: "Company", items: [
    { q: "What is xZark?", a: "xZark is an independent technology company focused on cybersecurity, privacy, and secure engineering." },
    { q: "What does xZark work on?", a: "Our technical focus includes application security, identity and access, infrastructure protection, and privacy-aware system design." },
    { q: "Who does xZark work with?", a: "We engage with organizations and technology teams responsible for digital products, applications, data, and infrastructure." },
    { q: "How can an organization work with xZark?", a: <>Contact xZark with your business requirement and relevant technical context. We will review the inquiry and confirm whether the scope and availability are a fit through the <Link className="underline underline-offset-4" href="/contact">contact page</Link>.</> },
    { q: "Does contacting xZark create a service commitment?", a: "No. An inquiry starts a conversation; scope, availability, and terms are confirmed directly before any engagement." },
  ]},
  { title: "Security & Engineering", items: [
    { q: "How does xZark approach cybersecurity?", a: "We consider security across the system: identity, application design, infrastructure, access boundaries, and data. The appropriate controls depend on the architecture and threat context." },
    { q: "What is security by design?", a: "Security by design integrates threat analysis, trust boundaries, access controls, and protective measures into architecture and development rather than treating security as a final layer." },
    { q: "Does xZark publish certifications or audit results?", a: "The website does not claim certifications, independent audits, or customer results. Such claims should be supported by verifiable documentation." },
    { q: "Does xZark guarantee complete protection?", a: "No. No system or security measure can guarantee complete protection. Security work reduces and manages risk in a defined context; it cannot remove all risk." },
    { q: "How do I raise a security concern?", a: <>Email <a className="underline underline-offset-4" href="mailto:contact@xzark.co?subject=Security%20inquiry">contact@xzark.co</a> with a concise description. Do not include credentials, personal data, or details that could expose systems or other people.</> },
  ]},
  { title: "Privacy & Website", items: [
    { q: "Does the contact page store or send form submissions?", a: "The site uses a direct email link rather than a contact form. Information is sent only if you choose to email xZark; your email provider will process that message." },
    { q: "What analytics does the website use?", a: "Optional Vercel Web Analytics is enabled only after you opt in through the cookie controls. The site also stores a first-party cookie to remember your preference." },
    { q: "How can I change my cookie preferences?", a: <>Manage your selection from the <Link className="underline underline-offset-4" href="/cookies#manage-preferences">Cookie Policy</Link>. Optional analytics remains off unless enabled.</> },
    { q: "How can I submit a privacy request?", a: <>Email <a className="underline underline-offset-4" href="mailto:contact@xzark.co?subject=Privacy%20request">contact@xzark.co</a> with “Privacy request” in the subject, or see the <Link className="underline underline-offset-4" href="/privacy">Privacy Policy</Link>.</> },
    { q: "Does the website offer an account or customer portal?", a: "No account or customer portal is provided through this public website." },
  ]},
  { title: "Careers", items: [
    { q: "Are there open positions at xZark?", a: <>Open roles are listed on the <Link className="underline underline-offset-4" href="/careers">Careers page</Link> when available. No vacancies are listed at this time.</> },
    { q: "How can I make a careers inquiry?", a: <>Email <a className="underline underline-offset-4" href="mailto:contact@xzark.co?subject=Careers%20inquiry">contact@xzark.co</a>. Please do not send sensitive personal information unless it is requested for a specific recruitment process.</> },
  ]},
]

const allCategories = "All topics"

function getSearchableText(value: ReactNode): string {
  if (typeof value === "string" || typeof value === "number") return String(value)
  if (Array.isArray(value)) return value.map(getSearchableText).join(" ")
  if (isValidElement<{ children?: ReactNode }>(value)) return getSearchableText(value.props.children)
  return ""
}

export function FaqContent() {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState(allCategories)
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredCategories = useMemo(() => categories
    .filter((category) => activeCategory === allCategories || category.title === activeCategory)
    .map((category) => ({ ...category, items: category.items.filter((item) => !normalizedQuery || `${category.title} ${item.q} ${getSearchableText(item.a)}`.toLocaleLowerCase().includes(normalizedQuery)) }))
    .filter((category) => category.items.length > 0), [activeCategory, normalizedQuery])
  const resultCount = filteredCategories.reduce((count, category) => count + category.items.length, 0)

  return (
    <section lang="en" className="border-b border-border/60 bg-background py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <label htmlFor="faq-search" className="sr-only">Search frequently asked questions</label>
        <div className="relative max-w-xl"><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input id="faq-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions and answers" className="h-11 pl-10" /></div>
        <div role="group" className="mt-5 flex flex-wrap gap-2" aria-label="Filter questions by category">
          {[allCategories, ...categories.map((category) => category.title)].map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className="rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:border-primary/60 aria-pressed:border-primary aria-pressed:text-primary">{category}</button>)}
        </div>
        <p className="mt-5 text-xs text-muted-foreground" aria-live="polite">{`${resultCount} ${resultCount === 1 ? "answer" : "answers"}`}</p>
        <div className="mt-8 flex flex-col gap-10">
          {filteredCategories.length > 0 ? filteredCategories.map((category) => (
            <section key={category.title} aria-labelledby={`faq-${category.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`}>
              <h2 id={`faq-${category.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{category.title}</h2>
              <Accordion type="single" collapsible className="mt-3 w-full">{category.items.map((item, index) => <AccordionItem key={item.q} value={`${category.title}-${index}`} className="border-border/60"><AccordionTrigger className="py-5 text-left text-base font-medium tracking-tight hover:no-underline data-[state=open]:text-primary">{item.q}</AccordionTrigger><AccordionContent className="max-w-3xl pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
            </section>
          )) : <div className="border border-border/70 p-6 text-sm text-muted-foreground">No matching questions. Try another search or select a different category.</div>}
        </div>
      </div>
    </section>
  )
}
