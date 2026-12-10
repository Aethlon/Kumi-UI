/* Renders the canonical example in jsdom and checks that its aria references
   resolve, plus the window-shift interaction and motion state. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunWindow } from "./run-window"
import Example from "./examples/run-window"

describe("run-window", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="run-window"]')).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("shifts the window with the controls and publishes the range", () => {
    const onChange = vi.fn()
    const { container } = render(
      <RunWindow defaultStartHour={2} defaultEndHour={6} nowHour={4} onChange={onChange} />,
    )
    const root = container.querySelector('[data-slot="run-window"]') as HTMLElement
    expect(root.getAttribute("data-start-hour")).toBe("2")
    expect(root.getAttribute("data-end-hour")).toBe("6")
    expect(root.getAttribute("data-in-window")).toBe("")

    fireEvent.click(screen.getByRole("button", { name: "Shift window later" }))

    expect(onChange).toHaveBeenCalledWith(3, 7)
    expect(root.getAttribute("data-start-hour")).toBe("3")
    expect(root.getAttribute("data-end-hour")).toBe("7")
    expect(screen.getByText("03:00–07:00")).toBeTruthy()
  })

  it("marks the window outside when now is out of range", () => {
    const { container } = render(
      <RunWindow defaultStartHour={2} defaultEndHour={6} nowHour={12} />,
    )
    const root = container.querySelector('[data-slot="run-window"]') as HTMLElement
    expect(root.hasAttribute("data-in-window")).toBe(false)
    expect(screen.getByText("Outside window")).toBeTruthy()
  })

  it("keeps the ruler motion-reduced and the shift targets touch sized", () => {
    const { container } = render(<RunWindow />)
    expect(screen.getByRole("button", { name: "Shift window later" }).className).toContain(
      "max-sm:min-h-11",
    )
    const bar = container.querySelector('[class*="bg-brand"]') as HTMLElement
    expect(bar.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })
})
