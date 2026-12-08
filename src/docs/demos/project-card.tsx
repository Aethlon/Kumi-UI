import * as React from "react"

import {
  ProjectCard,
  type ProjectCardStatus,
} from "@/components/ui/project-card"

export default function ProjectCardDemo() {
  const [status, setStatus] = React.useState<ProjectCardStatus>("on-track")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ProjectCard
        title="Apollo launch"
        subtitle="Workspace redesign · Q3 release"
        dueLabel="DUE FRI 12 SEP"
        subtasks={[
          { label: "Discovery interviews", done: true },
          { label: "Design tokens", done: true },
          { label: "Onboarding flow", done: true },
          { label: "Settings shell", done: true },
          { label: "Beta invites", done: false },
          { label: "Launch checklist", done: false },
        ]}
        people={[
          { initials: "AM", name: "Ada Merritt" },
          { initials: "JK", name: "Jonas Keller" },
          { initials: "SV", name: "Sara Vidal" },
          { initials: "TP", name: "Tomás Prieto" },
          { initials: "RN", name: "Ruth Nguyen" },
        ]}
        status={status}
        onStatusChange={setStatus}
        links={[
          { label: "Project brief", href: "#" },
          { label: "Design file", href: "#" },
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        STATUS — {status.replace("-", " ").toUpperCase()} · HOVER TO EXPAND
      </p>
    </div>
  )
}
