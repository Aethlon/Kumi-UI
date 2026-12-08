import { NavigationMenu } from "@/components/ui/navigation-menu"

export default function NavigationMenuDemo() {
  return (
    <div className="w-full max-w-xl pb-40">
      <NavigationMenu
        items={[
          {
            label: "Platform",
            links: [
              { label: "Relays", description: "Live fleet and health" },
              { label: "Runs", description: "Agent executions in flight" },
              { label: "Agents", description: "Planner, reviewer and workers" },
              { label: "Usage", description: "Tokens and spend by workspace" },
            ],
          },
          {
            label: "Company",
            links: [
              { label: "About", description: "What Kumi is building" },
              { label: "Changelog", description: "Recent releases to the grid" },
            ],
          },
        ]}
      />
    </div>
  )
}
