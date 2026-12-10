import {
  UnderlineTabs,
  UnderlineTabsContent,
  UnderlineTabsList,
  UnderlineTabsTrigger,
} from "@kumi/ui/underline-tabs"

const VIEWS = {
  overview: {
    body: "Aggregate state across every relay in the workspace.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  runs: {
    body: "Recent workflow runs with their terminal states.",
    meta: "RUNS / 48 — FAILED / 1",
  },
  logs: {
    body: "Operator and system events, newest first.",
    meta: "LAST EVENT / 08:41:32",
  },
} as const

export function UnderlineTabsExample() {
  return (
    <UnderlineTabs defaultValue="overview" className="max-w-md">
      <UnderlineTabsList aria-label="Dashboard">
        <UnderlineTabsTrigger value="overview">Overview</UnderlineTabsTrigger>
        <UnderlineTabsTrigger value="runs">Runs</UnderlineTabsTrigger>
        <UnderlineTabsTrigger value="logs">Logs</UnderlineTabsTrigger>
      </UnderlineTabsList>
      {(Object.entries(VIEWS) as Array<[keyof typeof VIEWS, (typeof VIEWS)[keyof typeof VIEWS]]>).map(
        ([value, view]) => (
          <UnderlineTabsContent key={value} value={value} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
          </UnderlineTabsContent>
        ),
      )}
    </UnderlineTabs>
  )
}

export default UnderlineTabsExample
