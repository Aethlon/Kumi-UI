import { LaunchPlan, type LaunchPlanGroup } from "@kumi/ui/launch-plan"

const GROUPS: LaunchPlanGroup[] = [
  {
    id: "design",
    label: "Design",
    tone: "emerald",
    tasks: [
      { id: "usage-export", title: "Usage export", detail: "CSV and API", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "not-started", priority: "low", progress: [2, 3, 3, 4, 6, 8], due: "Aug 1" },
      { id: "launch-email", title: "Launch email", detail: "Two-step sequence", owner: { name: "Chloe Wu", email: "chloe.wu@acme.com" }, status: "blocked", priority: "medium", progress: [3, 7, 7, 8, 8, 8], due: "Jul 25" },
      { id: "brand-refresh", title: "Brand refresh", detail: "Logo, colour and type", owner: { name: "Chloe Wu", email: "chloe.wu@acme.com" }, status: "done", priority: "medium", progress: [2, 4, 6, 8, 10, 12], due: "Jun 27" },
      { id: "icon-set", title: "Icon set", detail: "Outline and filled, 24px", owner: { name: "Amara Okafor", email: "amara@acme.com" }, status: "in-review", priority: "low", progress: [3, 5, 7, 9, 11], due: "Jul 15" },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    tone: "violet",
    tasks: [
      { id: "onboarding", title: "Onboarding flow", detail: "Welcome tour and checklist", owner: { name: "Amara Okafor", email: "amara@acme.com" }, status: "in-progress", priority: "high", progress: [2, 4, 5, 8, 10, 13], due: "Jul 8" },
      { id: "landing", title: "Landing page", detail: "Final copy and visuals", owner: { name: "Amara Okafor", email: "amara@acme.com" }, status: "done", priority: "high", progress: [3, 5, 8, 10, 12, 14], due: "Jul 4" },
      { id: "billing", title: "Billing webhooks", detail: "Retries and alerts", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "in-progress", priority: "high", progress: [2, 3, 6, 8, 9, 12], due: "Jul 18" },
      { id: "sso", title: "Single sign-on", detail: "SAML and Google", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "in-progress", priority: "high", progress: [2, 5, 7, 7, 10, 12], due: "Aug 8" },
      { id: "audit", title: "Audit log", detail: "Who changed what, when", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "not-started", priority: "medium", progress: [3, 4, 4, 7, 9, 13], due: "Aug 15" },
      { id: "rate-limits", title: "Rate limits", detail: "Per key, per minute", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "in-review", priority: "medium", progress: [2, 4, 7, 9, 11, 13], due: "Jul 29" },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    tone: "rose",
    tasks: [
      { id: "launch-video", title: "Launch video", detail: "60-second product tour", owner: { name: "Chloe Wu", email: "chloe.wu@acme.com" }, status: "in-progress", priority: "high", progress: [2, 4, 6, 9, 11, 13], due: "Jul 22" },
      { id: "press-kit", title: "Press kit", detail: "Embargoed assets", owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" }, status: "not-started", priority: "low", progress: [3, 4, 6, 8], due: "Aug 5" },
    ],
  },
]

function LaunchPlanExample() {
  return (
    <div className="w-full">
      <LaunchPlan title="Q3 launch plan" groups={GROUPS} />
    </div>
  )
}

export default LaunchPlanExample
