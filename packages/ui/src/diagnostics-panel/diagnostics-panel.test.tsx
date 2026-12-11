/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiagnosticsPanel } from "./diagnostics-panel"
import Example from "./examples/diagnostics-panel"

const Story = () => <Example />

describe("diagnostics-panel", () => {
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

  it("prints severity words, counts, and staggers rows on mount", () => {
    const { container } = render(
      <DiagnosticsPanel
        diagnostics={[
          { severity: "error", message: "Boom failed", file: "a.tsx", line: 1 },
          { severity: "warning", message: "Careful now", file: "b.tsx", line: 2 },
        ]}
      />,
    )
    expect(screen.getByText("1 ERRORS")).toBeTruthy()
    expect(screen.getByText("error:")).toBeTruthy()
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="diagnostics-panel"]')?.className).toContain("s02-dialog-in")
  })

  it("shows the clean state with no diagnostics", () => {
    render(<DiagnosticsPanel diagnostics={[]} />)
    expect(screen.getByText("CLEAN")).toBeTruthy()
    expect(screen.getByText("No diagnostics.")).toBeTruthy()
  })
})
