/* Smoke test over the canonical example plus interaction assertions on the
   open/closed state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible"
import Example from "./examples/collapsible"

const Story = () => <Example />

describe("collapsible", () => {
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

  it("toggles aria-expanded and the printed state on activation", () => {
    render(<Story />)
    const trigger = screen.getByRole("button", { name: /Relay details/ })
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("STATE / OPEN")).toBeTruthy()

    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(screen.getByText("STATE / CLOSED")).toBeTruthy()
  })

  it("gives the trigger a 44px target with hover, press and focus states", () => {
    render(
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>
          <p>Body</p>
        </CollapsibleContent>
      </Collapsible>,
    )
    const trigger = screen.getByRole("button", { name: "Details" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("hover:bg-accent/60")
    expect(trigger.className).toContain("active:bg-accent")
    expect(trigger.className).toContain("focus-visible:ring-3")
  })

  it("tweens panel height and opacity instead of snapping", () => {
    const { container } = render(<Story />)
    const panel = container.querySelector('[data-slot="collapsible-content"]')
    expect(panel?.className).toContain("collapsible-panel-height")
    expect(panel?.className).toContain("transition-[height,opacity]")
    expect(panel?.className).toContain("data-ending-style:opacity-0")
  })
})
