/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TableArtifact } from "./table-artifact"
import Example from "./examples/table-artifact"

const Story = () => <Example />

const COLUMNS = [
  { key: "relay", label: "Relay" },
  { key: "runs", label: "Runs" },
  { key: "cost", label: "Cost" },
]

describe("table-artifact", () => {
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

  it("renders column headers and row cells", () => {
    render(
      <TableArtifact
        title="Run cost by relay"
        columns={COLUMNS}
        rows={[{ relay: "relay-07", runs: 128, cost: "$12.40" }]}
      />,
    )
    expect(screen.getByText("Relay")).toBeTruthy()
    expect(screen.getByText("relay-07")).toBeTruthy()
    expect(screen.getByText("128")).toBeTruthy()
    expect(screen.getByText("$12.40")).toBeTruthy()
  })

  it("shows an empty state when there are no rows", () => {
    render(<TableArtifact title="Run cost by relay" columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows yet.")).toBeTruthy()
  })
})
