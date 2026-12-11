/* Smoke test over the canonical example plus interaction assertions on the
   open/closed state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/accordion"

const Story = () => <Example />

describe("accordion", () => {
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

  it("starts with the first panel expanded and toggles on activation", () => {
    render(<Story />)
    const first = screen.getByRole("button", { name: /What is System 02/ })
    const second = screen.getByRole("button", { name: /Does it use springs/ })
    expect(first.getAttribute("aria-expanded")).toBe("true")
    expect(second.getAttribute("aria-expanded")).toBe("false")

    fireEvent.click(second)
    expect(second.getAttribute("aria-expanded")).toBe("true")
    expect(first.getAttribute("aria-expanded")).toBe("false")
  })

  it("gives triggers a 44px target and an eased background press", () => {
    render(<Story />)
    const trigger = screen.getByRole("button", { name: /What is System 02/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("duration-150")
    expect(trigger.className).toContain("ease-[var(--ease-snappy)]")
    expect(trigger.className).toContain("active:bg-accent")
  })

  it("tweens panel height and opacity instead of snapping", () => {
    const { container } = render(<Story />)
    const panel = container.querySelector('[data-slot="accordion-content"]')
    expect(panel?.className).toContain("accordion-panel-height")
    expect(panel?.className).toContain("transition-[height,opacity]")
    expect(panel?.className).toContain("data-starting-style:opacity-0")
  })
})
