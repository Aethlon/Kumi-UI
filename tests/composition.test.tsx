/*
 * Composition contract.
 *
 * A composite/domain component that renders the same semantic object as a
 * shipped primitive must import and render that primitive instead of copying
 * its markup. architecture/composition-map.md is the human-readable contract;
 * this suite is the executable half.
 *
 * Each entry mirrors an *enforced* row of the map. The canonical example is
 * rendered (examples are the supported consumer path and carry the data a
 * component needs) and every listed primitive is asserted through its
 * `data-slot`. A missing example skips the row instead of failing the suite so
 * a temporarily absent slug cannot break unrelated work.
 *
 * Kept deliberately small: no axe runs, no snapshots, one render per row.
 */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

type ExampleModule = { default: React.ComponentType }

const examples = import.meta.glob(
  "/packages/ui/src/*/examples/*.tsx",
) as Record<string, () => Promise<ExampleModule>>

function exampleFor(slug: string) {
  return examples[`/packages/ui/src/${slug}/examples/${slug}.tsx`]
}

/**
 * `slots` contains the composite's own root slot (sanity: the right component
 * rendered) followed by one representative `data-slot` per composed primitive.
 * Keep in sync with the "Enforced compositions" table in
 * architecture/composition-map.md.
 */
const COMPOSITES: { slug: string; slots: string[] }[] = [
  // Table + Button + SearchInput (which renders InputGroup).
  { slug: "data-table", slots: ["data-table", "table", "button", "input-group"] },
  // Badge for the delta / LIVE marker.
  { slug: "metric-card", slots: ["metric-card", "badge"] },
  // StatusIndicator + Progress.
  { slug: "agent-card", slots: ["agent-card", "status-indicator", "progress"] },
  // Badge for risk, Button for approve / deny.
  { slug: "approval-card", slots: ["approval-card", "badge", "button"] },
  // Empty is layout-only; its canonical example places Button in EmptyContent.
  { slug: "empty", slots: ["empty", "button"] },
  // Spinner for the running step.
  { slug: "task-checklist", slots: ["task-checklist", "spinner"] },
]

describe("composites reuse primitives", () => {
  for (const { slug, slots } of COMPOSITES) {
    const load = exampleFor(slug)

    it.skipIf(!load)(`${slug} composes ${slots.slice(1).join(", ")}`, async () => {
      const { default: Example } = await load!()
      const { container } = render(<Example />)

      const missing = slots.filter(
        (slot) => container.querySelector(`[data-slot="${slot}"]`) === null,
      )

      expect(
        missing,
        `${slug} must render every composed primitive; missing [data-slot]: ${missing.join(", ")}`,
      ).toEqual([])
    }, 60_000)
  }
})
