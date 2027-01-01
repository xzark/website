import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

const socialLinks = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "X", href: `https://x.com/${siteConfig.twitter.replace("@", "")}` },
];

const accessRequestHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  "Solicitação de acesso",
)}`;

async function getCurrentYear() {
  "use cache";

  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.72 0.18 245 / 0.5), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-baseline gap-2">
              <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
                xZark
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
                Technologies
              </span>
            </Link>

            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary">
              {siteConfig.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2
              id="footer-navigation"
              className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground"
            >
              Navegação
            </h2>

            <ul className="mt-5 flex flex-col gap-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Início
                </Link>
              </li>

              <li>
                <a
                  href={accessRequestHref}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Solicitar acesso
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-channels">
            <h2
              id="footer-channels"
              className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground"
            >
              Canais
            </h2>

            <ul className="mt-5 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail aria-hidden className="size-3.5 text-primary" />
                  {siteConfig.email}
                </a>
              </li>

              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 text-muted-foreground/70 transition-colors group-hover:text-primary"
                    />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>

          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
            {siteConfig.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
