/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/agent-run-timeline"

const Story = () => <Example />

describe("agent-run-timeline", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps timeline content flexible and tool-call names truncating", () => {
    const { container } = render(<Story />)
    const root = container.querySelector('[data-slot="agent-run-timeline"]')
    expect(root).toBeTruthy()

    const content = root?.querySelector('[data-slot="timeline-content"]')
    expect(content).toHaveClass("min-w-0", "flex-1")

    const name = root?.querySelector('[data-slot="tool-call-name"]')
    expect(name).toHaveClass("min-w-0", "flex-1", "truncate")

    const status = root?.querySelector('[data-slot="tool-call-status"]')
    expect(status).toHaveClass("shrink-0", "whitespace-nowrap")

    // Progress steps inside the run stay readable when done.
    const stepLabels = [...(root?.querySelectorAll('[data-slot="task-checklist"] li span') ?? [])]
      .filter((s) => !s.classList.contains("sr-only") && s.textContent?.trim())
    expect(stepLabels.length).toBeGreaterThan(0)
    for (const label of stepLabels) {
      expect(label.className).not.toContain("line-through")
    }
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
