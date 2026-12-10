import { BreadcrumbTrail } from "@kumi/ui/breadcrumb-trail"

export default function BreadcrumbTrailExample() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <BreadcrumbTrail
        maxItems={4}
        items={[
          { label: "Workspace", href: "#/workspace" },
          { label: "Agents", href: "#/agents" },
          { label: "Relay 02", href: "#/relay-02" },
          { label: "Telemetry", href: "#/telemetry" },
          { label: "Sessions", href: "#/sessions" },
          { label: "Session 4815" },
        ]}
      />
      <BreadcrumbTrail
        variant="compact"
        items={[
          { label: "Home", href: "#/" },
          { label: "Docs", href: "#/docs" },
          { label: "Navigation" },
        ]}
      />
    </div>
  )
}

export { BreadcrumbTrailExample }
