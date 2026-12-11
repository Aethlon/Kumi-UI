/* Smoke test over the canonical example plus interaction/state assertions
   (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BottomNav } from "./bottom-nav"
import Example from "./examples/bottom-nav"

const Story = () => <Example />

const ITEMS = [
  { id: "home", label: "Home", icon: <span aria-hidden>H</span> },
  { id: "runs", label: "Runs", icon: <span aria-hidden>R</span> },
]

describe("bottom-nav", () => {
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

  it("moves aria-current and reports selection on activation", () => {
    const onChange = vi.fn()
    render(<BottomNav items={ITEMS} defaultValue="home" onChange={onChange} />)
    expect(screen.getByRole("button", { name: "Home" }).getAttribute("aria-current")).toBe("page")
    fireEvent.click(screen.getByRole("button", { name: "Runs" }))
    expect(onChange).toHaveBeenCalledWith("runs")
    expect(screen.getByRole("button", { name: "Runs" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("button", { name: "Runs" }).hasAttribute("data-active")).toBe(true)
  })

  it("gives items 44px targets with press, hover and focus tweens", () => {
    const { container } = render(<BottomNav items={ITEMS} defaultValue="home" />)
    const button = screen.getByRole("button", { name: "Home" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.97]")
    expect(button.className).toContain("duration-150")
    expect(button.className).toContain("focus-visible:ring-3")
    const nav = container.querySelector('[data-slot="bottom-nav"]')
    expect(nav?.className).toContain("max-w-full")
    expect(nav?.className).toContain("overflow-x-auto")
  })

  it("example readout tracks the active destination", () => {
    render(<Story />)
    expect(screen.getByText("ACTIVE / RUNS")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Settings" }))
    expect(screen.getByText("ACTIVE / SETTINGS")).toBeTruthy()
  })
})
