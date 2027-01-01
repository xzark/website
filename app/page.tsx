"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  Globe2,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

import { GridBackground } from "@/components/site/grid-background";

export default function ComingSoonPage() {
  return (
    <main className="relative min-h-screen overflow-hidden border-b border-border/60 bg-background">
      <GridBackground />

      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[600px] opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at top, oklch(0.72 0.18 245 / 0.16), transparent 72%)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-20 sm:px-6 lg:px-8">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 py-1 backdrop-blur">
            <span
              aria-hidden
              className="size-1.5 animate-pulse-soft rounded-full bg-warning"
            />

            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
              Estamos preparando algo extraordinário
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-success" />
              <span>SOC 2 · ISO 27001</span>
            </div>

            <div className="flex items-center gap-2">
              <Globe2 className="size-3.5 text-primary" />
              <span>32 regiões globais</span>
            </div>
          </div>
        </motion.div>

        {/* Hero */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="mt-20 grid gap-16 xl:grid-cols-[1.1fr_520px] xl:items-start">
            {/* Left side */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/40 px-3 py-1 backdrop-blur"
              >
                <Sparkles className="size-3.5 text-primary" />

                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
                  The Future of Digital Infrastructure
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-10 text-balance font-sans text-[15vw] leading-[0.9] tracking-tight md:text-[10vw] lg:text-[8rem]"
              >
                <span className="block">
                  Engineering the{" "}
                  <span className="font-serif italic text-primary text-glow">
                    future
                  </span>
                  .
                </span>

                <span className="block text-foreground/90">
                  We are almost there.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                A xZark está construindo uma nova geração de soluções
                tecnológicas, desenvolvidas para transformar a maneira como
                empresas operam, protegem e escalam seus negócios.
              </motion.p>

              {/* Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-10 grid gap-4 sm:grid-cols-3"
              >
                <HeroMetric
                  label="Threats blocked"
                  value="1.2M+"
                />

                <HeroMetric
                  label="Average latency"
                  value="7.8ms"
                />

                <HeroMetric
                  label="Infrastructure uptime"
                  value="99.999%"
                />
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90"
                >
                  Solicitar acesso
                  <ArrowUpRight className="ml-1 size-4" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-transparent px-5 text-sm font-medium hover:bg-accent/40"
                >
                  Explorar plataforma
                </Link>
              </motion.div>

              {/* Bottom meta */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-5 text-xs text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <Clock3 className="size-3.5 text-primary" />
                  <span>Launch rollout in progress</span>
                </div>

                <div className="flex items-center gap-2">
                  <LockKeyhole className="size-3.5 text-success" />
                  <span>Zero-trust architecture</span>
                </div>

                <div className="flex items-center gap-2">
                  <Terminal className="size-3.5 text-primary" />
                  <span>Enterprise deployment ready</span>
                </div>
              </motion.div>
            </div>

            {/* Right side */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-6"
            >
              <PreviewPanel />
              <InfrastructurePanel />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* Preview */

function PreviewPanel() {
  return (
    <div className="relative">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute -inset-x-10 -inset-y-6 -z-10 rounded-[32px] opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.72 0.18 245 / 0.22), transparent)",
        }}
      />

      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/50 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-destructive/60" />
            <span className="size-2.5 rounded-full bg-warning/60" />
            <span className="size-2.5 rounded-full bg-success/60" />
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
            xzark.preview — secure environment
          </span>

          <span className="font-mono text-[10.5px] text-muted-foreground">
            v12.4
          </span>
        </div>

        {/* Body */}
        <div className="grid gap-0 lg:grid-cols-[1fr_260px]">
          <div className="p-5 font-mono text-[12.5px] leading-relaxed">
            <TerminalLine prompt user="ops@xzark" host="prod">
              xzark deploy --policy zero-trust
            </TerminalLine>

            <TerminalLine type="info">
              <span className="text-primary">›</span> Validating security
              policies ...
            </TerminalLine>

            <TerminalLine type="info">
              <span className="text-primary">›</span> Issuing mTLS certificates
              ...
            </TerminalLine>

            <TerminalLine type="info">
              <span className="text-primary">›</span> Provisioning secure edge
              network ...
            </TerminalLine>

            <TerminalLine type="success">
              <span className="text-success">✓</span> Infrastructure deployed
              successfully
            </TerminalLine>

            <TerminalLine type="muted">
              audit_id: xzark.audit/7f93aa2d
            </TerminalLine>

            <TerminalLine prompt user="ops@xzark" host="prod">
              <span className="text-foreground">_</span>

              <span className="ml-px inline-block h-3.5 w-2 animate-pulse bg-primary align-middle" />
            </TerminalLine>
          </div>

          {/* Sidebar */}
          <aside className="border-l border-border/60 bg-background/30 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Live Telemetry
            </p>

            <div className="mt-5 space-y-5">
              <Status
                label="Identity"
                value="Operational"
                good
              />

              <Status
                label="xVault"
                value="Secured"
                good
              />

              <Status
                label="xShield"
                value="Deploying"
              />

              <Status
                label="Global edge"
                value="Monitoring"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* Extra infra panel */

function InfrastructurePanel() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <InfoCard
        title="Identity & Access"
        description="Autenticação moderna com sessões seguras, RBAC e políticas centralizadas."
      />

      <InfoCard
        title="Encrypted Vault"
        description="Gerenciamento de segredos, rotação automática e criptografia de ponta a ponta."
      />

      <InfoCard
        title="Global Protection"
        description="Proteção distribuída com baixa latência e isolamento inteligente."
      />

      <InfoCard
        title="Observability"
        description="Auditoria em tempo real, logs imutáveis e telemetria contínua."
      />
    </div>
  );
}

/* Components */

function HeroMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/40 p-5 backdrop-blur">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>

      <p className="mt-3 font-mono text-2xl text-foreground">
        {value}
      </p>
    </div>
  );
}

function InfoCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/40 p-5 backdrop-blur">
      <h3 className="text-sm font-medium text-foreground">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function Status({
  label,
  value,
  good,
}: {
  label: string;
  value: string;
  good?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border/50 pb-4 last:border-none last:pb-0">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>

      <div className="flex items-center gap-2">
        <span
          className={
            good
              ? "size-2 rounded-full bg-success"
              : "size-2 rounded-full bg-warning"
          }
        />

        <span className="font-mono text-[11px] text-foreground">
          {value}
        </span>
      </div>
    </div>
  );
}

function TerminalLine({
  children,
  prompt,
  user,
  host,
  type = "default",
}: {
  children: React.ReactNode;
  prompt?: boolean;
  user?: string;
  host?: string;
  type?: "default" | "info" | "success" | "muted";
}) {
  return (
    <div className="flex gap-2">
      {prompt ? (
        <span className="text-muted-foreground">
          <span className="text-primary">{user}</span>
          <span>@</span>
          <span className="text-foreground/80">{host}</span>
          <span className="ml-1">$</span>
        </span>
      ) : (
        <span aria-hidden className="w-0" />
      )}

      <span
        className={
          type === "muted"
            ? "text-muted-foreground"
            : type === "success"
              ? "text-foreground"
              : "text-foreground/90"
        }
      >
        {children}
      </span>
    </div>
  );
}
