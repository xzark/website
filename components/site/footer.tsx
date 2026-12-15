/**
 * Corporate footer — institutional and legal links.
 * Clear typography and an obvious hierarchy.
 */
import Link from "next/link"
import { Logo } from "./logo"
import { siteConfig } from "@/lib/site-config"
import { Github, Linkedin, Twitter } from "lucide-react"

const cols = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Security", href: "/security" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal & Trust",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Manage cookie preferences", href: "/cookies#manage-preferences" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      {/* Top glow line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand + description */}
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Independent cybersecurity, privacy, and technology engineering for digital products and infrastructure.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={siteConfig.github}
                aria-label="GitHub"
                className="inline-flex size-8 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Github className="size-3.5" />
              </a>
              <a
                href={siteConfig.linkedin}
                aria-label="LinkedIn"
                className="inline-flex size-8 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Linkedin className="size-3.5" />
              </a>
              <a
                href={`https://twitter.com/${siteConfig.twitter.replace("@", "")}`}
                aria-label="Twitter"
                className="inline-flex size-8 items-center justify-center rounded-md border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Twitter className="size-3.5" />
              </a>
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[13px] text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 md:flex-row md:items-center">
          <p className="font-mono text-[11px] text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="font-mono text-[11px] text-muted-foreground">
            <span>{siteConfig.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
