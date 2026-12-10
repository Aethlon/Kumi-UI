import {
  VerticalTabs,
  VerticalTabsContent,
  VerticalTabsList,
  VerticalTabsTrigger,
} from "@kumi/ui/vertical-tabs"

const SECTIONS = {
  overview: {
    title: "Overview",
    body: "Aggregate state across every relay in the workspace.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  activity: {
    title: "Activity",
    body: "The latest operator and system events, newest first.",
    meta: "LAST EVENT / 08:41:32",
  },
  settings: {
    title: "Settings",
    body: "Workspace defaults, access policy and retention windows.",
    meta: "POLICY / STANDARD",
  },
} as const

export function VerticalTabsExample() {
  return (
    <VerticalTabs defaultValue="overview" className="w-full max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-5">
        <VerticalTabsList aria-label="Section" className="shrink-0 sm:w-44">
          {(Object.keys(SECTIONS) as Array<keyof typeof SECTIONS>).map((value) => (
            <VerticalTabsTrigger key={value} value={value}>
              {SECTIONS[value].title}
            </VerticalTabsTrigger>
          ))}
        </VerticalTabsList>
        <div className="min-w-0 flex-1">
          {(Object.entries(SECTIONS) as Array<[keyof typeof SECTIONS, (typeof SECTIONS)[keyof typeof SECTIONS]]>).map(
            ([value, section]) => (
              <VerticalTabsContent key={value} value={value}>
                <p className="text-sm font-normal text-muted-foreground">{section.body}</p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
                  {section.meta}
                </p>
              </VerticalTabsContent>
            ),
          )}
        </div>
      </div>
    </VerticalTabs>
  )
}

export default VerticalTabsExample
