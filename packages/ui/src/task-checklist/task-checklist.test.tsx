/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/task-checklist"

const Story = () => <Example />

describe("task-checklist", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps done step labels readable (no strikethrough)", () => {
    const { container } = render(<Story />)
    const root = container.querySelector('[data-slot="task-checklist"]')
    expect(root).toBeTruthy()

    const labels = [...(root?.querySelectorAll("li") ?? [])].map((li) =>
      [...li.querySelectorAll("span")].find(
        (s) => !s.classList.contains("sr-only") && s.textContent?.trim(),
      ),
    )
    expect(labels.length).toBeGreaterThan(0)
    for (const label of labels) {
      expect(label?.className).not.toContain("line-through")
    }
    // Done steps still expose their state through the checked box.
    const doneBox = root?.querySelector('[role="checkbox"][aria-checked="true"]')
    expect(doneBox).toBeTruthy()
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
