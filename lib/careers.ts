import type { LucideIcon } from "lucide-react"
import { Code2, LockKeyhole, Network, Radar } from "lucide-react"

export type WorkModel = "Remote" | "Hybrid" | "On-site"
export type JobStatus = "open" | "closed"

export interface JobOpening {
  slug: string
  title: string
  department: string
  location: string
  model: WorkModel
  type: string
  status: JobStatus
  summary: string
  description: string
  responsibilities: string[]
  requirements: string[]
  niceToHave: string[]
  icon: LucideIcon
}

export const culturePrinciples = [
  {
    label: "Clarity before speed",
    description: "Explicit decisions, objective documentation, and room to ask the hard questions.",
  },
  {
    label: "Security as practice",
    description: "We treat security and privacy as product properties, not as a final step.",
  },
  {
    label: "Autonomy with accountability",
    description: "Ownership close to the context, with trust, rigor, and asynchronous communication.",
  },
  {
    label: "Applied curiosity",
    description: "We investigate complex systems and turn what we learn into better decisions.",
  },
]

export const jobOpenings: JobOpening[] = [
  {
    slug: "security-platform-engineer",
    title: "Security Platform Engineer",
    department: "Engineering",
    location: "Global / Americas",
    model: "Remote",
    type: "Full-time",
    status: "open",
    summary: "Build the primitives that make security and privacy a natural part of development.",
    description: "You will work on the technical foundation of xZark products, building clear, resilient, and observable systems for teams that run critical applications.",
    responsibilities: [
      "Design and implement platform components focused on identity, policies, and observability.",
      "Work with product and engineering to turn security problems into simple interfaces.",
      "Review technical decisions and contribute to quality and operational standards.",
    ],
    requirements: [
      "Professional experience with distributed systems or production infrastructure.",
      "Proficiency in one backend language and fundamentals of networking and operating systems.",
      "Clear written communication and a genuine interest in applied security.",
    ],
    niceToHave: ["Experience with Go, Rust, or TypeScript", "Familiarity with zero-trust and cloud infrastructure"],
    icon: Code2,
  },
  {
    slug: "application-security-researcher",
    title: "Application Security Researcher",
    department: "Security",
    location: "Global / Americas",
    model: "Remote",
    type: "Full-time",
    status: "open",
    summary: "Investigate how applications fail and help build better defenses.",
    description: "This role combines hands-on research, product analysis, and close collaboration with engineering to raise the security bar for xZark solutions.",
    responsibilities: [
      "Research vulnerability classes and abuse patterns in modern applications.",
      "Build reproductions, recommendations, and tools that speed up risk remediation.",
      "Share findings clearly, inside and outside the team.",
    ],
    requirements: [
      "Experience with application security, penetration testing, or reverse engineering.",
      "Ability to explain technical risks to different audiences.",
      "An ethical and careful approach when handling sensitive information.",
    ],
    niceToHave: ["Public research or participation in security communities", "Knowledge of supply chain security"],
    icon: LockKeyhole,
  },
  {
    slug: "network-reliability-engineer",
    title: "Network Reliability Engineer",
    department: "Infrastructure",
    location: "Global / Americas",
    model: "Hybrid",
    type: "Full-time",
    status: "closed",
    summary: "Help design predictable networks for systems that cannot rely on assumptions.",
    description: "This position is temporarily closed, but we keep the profile published to signal the skills we look for in future openings.",
    responsibilities: ["Model traffic topologies and policies", "Build diagnostic tools", "Take part in reliability reviews"],
    requirements: ["Experience with networks and distributed systems", "Systematic thinking and clear documentation"],
    niceToHave: ["Experience with service mesh", "Infrastructure automation"],
    icon: Network,
  },
]

export const careerTracks = [
  { label: "Engineering", icon: Code2 },
  { label: "Security", icon: Radar },
  { label: "Infrastructure", icon: Network },
]

export function getJobBySlug(slug: string) {
  return jobOpenings.find((job) => job.slug === slug)
}
