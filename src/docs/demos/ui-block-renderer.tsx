import { UiBlockRenderer } from "@/components/ui/ui-block-renderer"

const IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%231a1a1d'/%3E%3Crect x='80' y='190' width='90' height='70' rx='10' fill='%232dd4bf'/%3E%3Crect x='200' y='150' width='90' height='110' rx='10' fill='%23e8e8e8'/%3E%3Crect x='320' y='110' width='90' height='150' rx='10' fill='%23888'/%3E%3Crect x='440' y='70' width='90' height='190' rx='10' fill='%23e8e8e8'/%3E%3C/svg%3E"

export default function UiBlockRendererDemo() {
  return (
    <UiBlockRenderer
      blocks={[
        { type: "heading", text: "Q3 launch readiness" },
        {
          type: "paragraph",
          text: "The readiness sweep finished across all relay channels. Two checks are still warming up, and the rest are green for release.",
        },
        { type: "stat", label: "Release confidence", value: "86%" },
        {
          type: "image",
          src: IMAGE,
          alt: "Bar chart of rollout coverage rising across four relay channels",
          caption: "Rollout coverage by channel",
        },
        {
          type: "list",
          items: [
            "Mirror failover verified on channel three",
            "Checksum quarantine cleared after backfill",
            "Operator runbook drafted for the freeze window",
          ],
        },
        {
          type: "button",
          label: "Open launch plan",
          variant: "default",
        },
      ]}
    />
  )
}
