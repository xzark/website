"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ShieldCheck } from "lucide-react"

import { GridBackground } from "@/components/site/grid-background"

export default function NotFound() {
  const router = useRouter()

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push("/")
    }, 3200)

    return () => clearTimeout(timeout)
  }, [router])

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-background">
      <GridBackground />

      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[500px] opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at top, oklch(0.72 0.18 245 / 0.18), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 py-1 backdrop-blur"
        >
          <span
            aria-hidden
            className="size-1.5 animate-pulse-soft rounded-full bg-warning"
          />

          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
            Redirecting to secure environment
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 text-balance font-sans text-[15vw] leading-[0.92] tracking-tight md:text-[10vw] lg:text-[7rem]"
        >
          <span className="block">
            <span className="font-serif italic text-primary text-glow">
              private
            </span>
          </span>

          <span className="block text-foreground">
            environment.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          O ambiente solicitado ainda não está disponível publicamente.
          Você será redirecionado automaticamente para a infraestrutura principal.
        </motion.p>

        {/* Terminal preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-20 w-full max-w-3xl"
        >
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
                  xzark.secure
                </span>

                <span className="font-mono text-[10.5px] text-muted-foreground">
                  restricted
                </span>
              </div>

              {/* Body */}
              <div className="space-y-2 p-5 font-mono text-[12.5px] leading-relaxed">
                <Line prompt user="guest" host="xzark">
                  access private/environment
                </Line>

                <Line type="info">
                  <span className="text-primary">›</span> Validating access
                  permissions ...
                </Line>

                <Line type="info">
                  <span className="text-primary">›</span> Checking deployment
                  visibility ...
                </Line>

                <Line type="warning">
                  <span className="text-warning">!</span> Public environment not
                  released
                </Line>

                <Line type="success">
                  <ShieldCheck className="size-3.5 text-success" />
                  Redirecting to homepage ...
                </Line>

                <Line prompt user="guest" host="xzark">
                  <span className="text-foreground">_</span>

                  <span className="ml-px inline-block h-3.5 w-2 animate-pulse bg-primary align-middle" />
                </Line>
              </div>

              {/* Footer */}
              <div className="border-t border-border/60 bg-background/20 px-5 py-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Secure Redirect
                  </p>

                  <p className="font-mono text-[11px] text-primary">
                    3s
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}

function Line({
  children,
  prompt,
  user,
  host,
  type = "default",
}: {
  children: React.ReactNode
  prompt?: boolean
  user?: string
  host?: string
  type?: "default" | "info" | "warning" | "success"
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
          type === "warning"
            ? "flex items-center gap-2 text-warning"
            : type === "success"
              ? "flex items-center gap-2 text-foreground"
              : "text-foreground/90"
        }
      >
        {children}
      </span>
    </div>
  )
}