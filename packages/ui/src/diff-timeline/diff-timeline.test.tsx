/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { fireEvent, screen } from "@testing-library/react"

import { DiffTimeline } from "./diff-timeline"
import Example from "./examples/diff-timeline"

const Story = () => <Example />

describe("diff-timeline", () => {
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

  it("toggles the edits panel with grid-rows state and aria-expanded", () => {
    const { container } = render(
      <DiffTimeline
        files={[
          { path: "src/a.ts", added: 10, removed: 2, edits: [{ label: "Tweak header", added: 10, removed: 2 }] },
        ]}
      />,
    )
    const button = screen.getByRole("button", { name: /src\/a\.ts/ })
    expect(button.className).toContain("min-h-11")
    expect(button.getAttribute("aria-expanded")).toBe("true")
    const panel = container.querySelector('[id*="-edits-0"]')
    expect(panel?.className).toContain("grid-rows-[1fr]")
    fireEvent.click(button)
    expect(button.getAttribute("aria-expanded")).toBe("false")
    expect(panel?.className).toContain("grid-rows-[0fr]")
    expect(panel?.getAttribute("data-open")).toBeNull()
  })
})
