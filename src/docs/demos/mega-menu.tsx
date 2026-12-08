import { MegaMenu } from "@/components/ui/mega-menu"

export default function MegaMenuDemo() {
  return (
    <div className="flex w-full flex-col items-start gap-3 pb-64">
      <MegaMenu
        label="Platform"
        groups={[
          {
            heading: "Platform",
            links: [
              { label: "Relays", description: "Live fleet and health" },
              { label: "Runs", description: "Agent executions in flight" },
              { label: "Usage", description: "Tokens and spend by workspace" },
            ],
          },
          {
            heading: "Intelligence",
            links: [
              { label: "Memory", description: "Stored context, searchable" },
              { label: "Evals", description: "Scores against golden sets" },
              { label: "Guardrails", description: "Filters before and after" },
            ],
          },
          {
            heading: "Company",
            links: [
              { label: "About", description: "What Kumi is building" },
              { label: "Changelog", description: "Recent releases to the grid" },
              { label: "Careers", description: "Open roles on the team" },
            ],
          },
        ]}
        promo={{
          text: "New — scheduled runs now execute while you sleep.",
          ctaLabel: "See what's new",
        }}
      />
      <p className="text-sm font-normal text-muted-foreground">
        Hover the trigger to open; the panel stays put while you move into
        it.
      </p>
    </div>
  )
}
