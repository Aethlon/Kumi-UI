/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DataTable } from "./data-table"
import Example from "./examples/data-table"

const Story = () => <Example />

describe("data-table", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("DataTable interaction upgrade", () => {
  const ROWS = [
    { relay: "#B77C2", name: "Conveyor belt 4" },
    { relay: "#A013F", name: "Reflow oven M2" },
  ]

  it("stages visible rows in and toggles aria-sort on sort", () => {
    const { container } = render(
      <DataTable
        caption="Relay telemetry"
        columns={[
          { key: "relay", label: "Relay", sortable: true },
          { key: "name", label: "Name", sortable: true },
        ]}
        rows={ROWS}
        pageSize={4}
      />,
    )
    expect(container.querySelector('[data-slot="table-body"]')?.className).toContain("s02-list-in")
    const sortButton = screen.getByRole("button", { name: "Sort by Relay" })
    expect(sortButton.className).toContain("min-h-11")
    fireEvent.click(sortButton)
    expect(sortButton.closest("th")?.getAttribute("aria-sort")).toBe("ascending")
    fireEvent.click(sortButton)
    expect(sortButton.closest("th")?.getAttribute("aria-sort")).toBe("descending")
  })

  it("gives row actions a 44px target", () => {
    render(
      <DataTable
        caption="Relay telemetry"
        columns={[{ key: "name", label: "Name" }]}
        rows={ROWS}
        onRowAction={() => undefined}
      />,
    )
    const actions = screen.getAllByRole("button", { name: /Open row/ })
    expect(actions.length).toBeGreaterThan(0)
    expect(actions[0]?.className).toContain("min-h-11")
  })
})
