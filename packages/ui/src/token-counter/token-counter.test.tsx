import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenCounter } from "./token-counter"
import Example from "./examples/token-counter"

describe("token-counter", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="token-counter"]')).toBeTruthy()
  })

  it("pins the living example under reduced motion (jsdom stub)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
  })

  it("prints IN / OUT / TOTAL with formatted figures and a total brand dot", () => {
    const { container } = render(<TokenCounter input={68400} output={3120} />)
    expect(screen.getByText("IN")).toBeTruthy()
    expect(screen.getByText("OUT")).toBeTruthy()
    expect(screen.getByText("TOTAL")).toBeTruthy()
    expect(screen.getByText("68,400")).toBeTruthy()
    expect(screen.getByText("3,120")).toBeTruthy()
    expect(screen.getByText("71,520")).toBeTruthy()
    const root = container.querySelector('[data-slot="token-counter"]')
    expect(root?.getAttribute("data-total")).toBe("71520")
    expect(root?.getAttribute("aria-label")).toBe(
      "68,400 input tokens, 3,120 output tokens, 71,520 total",
    )
    const dots = container.querySelectorAll('[data-slot="token-counter-dot"]')
    expect(dots[0]?.className).not.toContain("bg-brand")
    expect(dots[2]?.className).toContain("bg-brand")
  })

  it("re-settles changed figures with an eased pop", () => {
    const { container, rerender } = render(<TokenCounter input={10} output={5} />)
    expect(container.querySelectorAll('[data-slot="token-counter-value"]')[0]?.className).toContain("s02-pop-in")
    rerender(<TokenCounter input={20} output={5} />)
    expect(screen.getByText("20")).toBeTruthy()
    expect(screen.getByText("25")).toBeTruthy()
  })
})
