import { SummaryPanel, type SummarySection } from "@kumi/ui/summary-panel"

const SECTIONS: SummarySection[] = [
  {
    id: "highlights",
    title: "Highlights",
    body: "Revenue grew 8% quarter over quarter while churn fell to its lowest level this year.",
    bullets: ["Revenue +8% QoQ.", "Churn at 1.9%.", "Support backlog cleared."],
  },
  {
    id: "risks",
    title: "Risks",
    body: "Two enterprise deals slipped into Q4, leaving the annual target dependent on a strong close.",
    bullets: ["Two enterprise deals slipped.", "Pricing change lands next week."],
  },
  {
    id: "decisions",
    title: "Decisions",
    body: "Frozen hiring until March; the saved budget funds the support expansion.",
    bullets: ["Frozen hiring until March.", "Support expansion funded from savings."],
  },
]

export default function SummaryPanelExample() {
  return (
    <div className="w-full max-w-xl">
      <SummaryPanel
        title="Quarter summary"
        subtitle="Finance review · Q3 · updated 08:42"
        sections={SECTIONS}
      />
    </div>
  )
}
