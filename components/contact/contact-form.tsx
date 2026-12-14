"use client"

/**
 * ContactForm — controlled contact form without a backend.
 * Submission is simulated for visual feedback only; the real integration
 * should be wired to a Server Action at deploy time.
 */
import { useState } from "react"
import Link from "next/link"
import { Check, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { validateContact, type FormIssue } from "@/lib/validation/forms"

type Status = "idle" | "loading" | "unavailable"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [topic, setTopic] = useState<string>("other")
  const [issues, setIssues] = useState<FormIssue[]>([])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const nextIssues = validateContact({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      topic,
      message: String(form.get("message") ?? ""),
      consent: form.get("consent") === "on",
    })
    setIssues(nextIssues)
    if (nextIssues.length > 0) return
    setStatus("unavailable")
  }

  if (status === "unavailable") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-lg border border-success/30 bg-success/5 p-6">
        <div className="inline-flex size-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
          <Check className="size-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-medium">Validation complete.</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            The form is ready, but submission is not yet connected to a backend. No message was sent.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setStatus("idle"); setIssues([]) }}
          className="border border-border/80"
        >
          Edit message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Name">
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className="h-10 bg-background/60"
          />
        </Field>
        <Field id="email" label="Work email">
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            className="h-10 bg-background/60"
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="company" label="Company">
          <Input
            id="company"
            name="company"
            required
            autoComplete="organization"
            placeholder="Company name"
            className="h-10 bg-background/60"
          />
        </Field>
        <Field id="topic" label="Topic">
          <Select value={topic} onValueChange={setTopic} name="topic">
            <SelectTrigger id="topic" className="h-10 bg-background/60">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="security">Security report</SelectItem>
              <SelectItem value="press">Press</SelectItem>
              <SelectItem value="career">Careers</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field id="message" label="Message">
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your security challenge, your current infrastructure, and what you are looking for."
          className="resize-y bg-background/60"
        />
      </Field>

      {issues.length > 0 && (
        <p role="alert" className="text-sm text-destructive">
          {issues[0].message}
        </p>
      )}

      <div className="flex items-start gap-2.5 pt-2">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-4 rounded border-border bg-background/60 text-primary focus:ring-primary/40"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-muted-foreground">
          I agree to the{" "}
          <Link href="/privacy" className="text-foreground underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{" "}
          and to the processing of my data as described.
        </label>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Local validation · nothing is sent
        </p>
        <Button
          type="submit"
          disabled={status === "loading"}
          className="h-10 rounded-md bg-foreground px-5 text-sm font-medium text-background hover:bg-foreground/90 disabled:opacity-70"
        >
          Validate message
          <Send className="size-4" />
        </Button>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  )
}
