import ProjectsClientPage from "./ProjectsClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Analytics Projects & Case Studies | Portfolio",
  description:
    "Explore enterprise analytics, business intelligence, and process improvement case studies that translate complex business challenges into actionable intelligence.",
}

export default function ProjectsPage() {
  return <ProjectsClientPage />
}
