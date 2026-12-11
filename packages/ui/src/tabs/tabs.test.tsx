import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/tabs"

const Story = () => <Example />

describe("tabs", () => {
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

  it("switches panels on click and marks the active tab selected", () => {
    render(<Story />)
    expect(screen.getByRole("tab", { name: /overview/i })).toHaveAttribute("aria-selected", "true")
    fireEvent.click(screen.getByRole("tab", { name: /telemetry/i }))
    expect(screen.getByRole("tab", { name: /telemetry/i })).toHaveAttribute(
      "aria-selected",
      "true",
    )
    expect(screen.getByText(/Streaming values/)).toBeTruthy()
  })

  it("gives triggers 44px touch targets and press feedback, and fades panels in", () => {
    const { container } = render(<Story />)
    const trigger = screen.getByRole("tab", { name: /overview/i })
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("focus-visible:ring-[3px]")
    const panel = container.querySelector('[data-slot="tabs-content"]')
    expect(panel?.className).toContain("s02-fade-in")
    expect(panel?.className).toContain("motion-reduce:animate-none")
  })
})
