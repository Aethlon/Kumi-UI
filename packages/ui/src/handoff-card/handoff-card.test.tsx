/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HandoffCard } from "./handoff-card"
import Example from "./examples/handoff-card"

const Story = () => <Example />

describe("handoff-card", () => {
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

  it("accepts a handoff, collapses the action row and pops the status", () => {
    const onAccept = vi.fn()
    const { container } = render(<HandoffCard from="Atlas" to="Scout" task="Run the plan" onAccept={onAccept} />)
    const card = () => container.querySelector('[data-slot="handoff-card"]') as HTMLElement
    const action = card().querySelector("[data-open]") as HTMLElement
    expect(card().getAttribute("data-state")).toBe("pending")
    expect(action.getAttribute("data-open")).toBe("true")
    expect(card().querySelector(".s02-check-pop")?.className).toContain("bg-rx-amber/12")

    fireEvent.click(screen.getByRole("button", { name: "Accept handoff" }))
    expect(onAccept).toHaveBeenCalledTimes(1)
    expect(card().getAttribute("data-state")).toBe("working")
    expect(action.getAttribute("data-open")).toBe("false")
    expect(action.hasAttribute("inert")).toBe(true)
    expect(card().querySelector(".s02-check-pop")?.textContent).toBe("WORKING")
    expect(card().querySelector(".s02-check-pop")?.className).toContain("bg-brand/12")
    expect(card().className).toContain("group")
  })
})
