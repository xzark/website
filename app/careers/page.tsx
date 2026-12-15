import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/site/announcement-bar"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { CareersPage } from "@/components/careers/careers-page"

export const metadata: Metadata = {
  title: "Careers at xZark",
  description: "Explore careers at xZark, an independent technology company focused on cybersecurity, privacy, and secure engineering.",
  alternates: { canonical: "/careers" },
}

export default function CareersRoute() {
  return <><AnnouncementBar /><Header /><CareersPage /><Footer /></>
}
