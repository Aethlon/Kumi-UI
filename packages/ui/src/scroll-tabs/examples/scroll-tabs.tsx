import {
  ScrollTabs,
  ScrollTabsContent,
  ScrollTabsList,
  ScrollTabsTrigger,
} from "@kumi/ui/scroll-tabs"

const SECTIONS = [
  { value: "overview", label: "Overview", body: "Aggregate state across every relay.", meta: "NODES / 12" },
  { value: "runs", label: "Runs", body: "Recent workflow runs and terminal states.", meta: "RUNS / 48" },
  { value: "logs", label: "Logs", body: "Operator and system events, newest first.", meta: "LAST / 08:41" },
  { value: "alerts", label: "Alerts", body: "Active alerts needing acknowledgement.", meta: "ACTIVE / 2" },
  { value: "deployments", label: "Deployments", body: "Release history per environment.", meta: "BUILDS / 214" },
  { value: "integrations", label: "Integrations", body: "Connected providers and webhook routes.", meta: "CONNECTED / 5" },
  { value: "billing", label: "Billing", body: "Plan usage and invoice history.", meta: "PLAN / TEAM" },
  { value: "settings", label: "Settings", body: "Workspace defaults and access policy.", meta: "POLICY / STD" },
] as const

export function ScrollTabsExample() {
  return (
    <ScrollTabs defaultValue="overview" className="w-full max-w-xs">
      <ScrollTabsList aria-label="Console section">
        {SECTIONS.map((section) => (
          <ScrollTabsTrigger key={section.value} value={section.value}>
            {section.label}
          </ScrollTabsTrigger>
        ))}
      </ScrollTabsList>
      {SECTIONS.map((section) => (
        <ScrollTabsContent key={section.value} value={section.value} className="mt-5">
          <p className="text-sm font-normal text-muted-foreground">{section.body}</p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{section.meta}</p>
        </ScrollTabsContent>
      ))}
    </ScrollTabs>
  )
}

export default ScrollTabsExample
