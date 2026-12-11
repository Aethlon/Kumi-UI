import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SummaryCard } from "./summary-card"
import { summaryCardVariants } from "./summary-card.variants"
import Example from "./examples/summary-card"

const BULLETS = ["Revenue grew 8% QoQ.", "Churn fell to 1.9%.", "Two enterprise deals slipped.", "Hiring freezes until March."]

describe("SummaryCard", () => {
  it("renders the TL;DR, meta and the collapsed bullet count", () => {
    const { container } = render(
      <SummaryCard
        summary="A steadier quarter with softer enterprise closes."
        bullets={BULLETS}
        meta="Q3 · 4 points"
      />,
    )
    expect(container.querySelector('[data-slot="summary-card"]')).toBeTruthy()
    expect(screen.getByText("TL;DR")).toBeTruthy()
    expect(screen.getByText(/steadier quarter/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="summary-card-bullet"]')).toHaveLength(4)
    const extra = container.querySelector('[data-slot="summary-card-extra"]')
    expect(extra?.getAttribute("data-expanded")).toBe("false")
    expect(extra?.getAttribute("aria-hidden")).toBe("true")
    expect(extra?.className).toContain("grid-rows-[0fr]")
    expect(container.querySelector('[data-slot="summary-card"]')?.getAttribute("data-expanded")).toBe(
      "false",
    )
  })

  it("expands and collapses the bullets, firing the callback", () => {
    const onExpandedChange = vi.fn()
    render(
      <SummaryCard
        summary="Short version."
        bullets={BULLETS}
        onExpandedChange={onExpandedChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Show all points/ }))
    expect(onExpandedChange).toHaveBeenCalledWith(true)
    expect(screen.getByText("Hiring freezes until March.")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Show fewer/ })).toBeTruthy()
    const toggle = screen.getByRole("button", { name: /Show fewer/ })
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.getAttribute("aria-expanded")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: /Show fewer/ }))
    expect(onExpandedChange).toHaveBeenCalledWith(false)
    expect(screen.getByRole("button", { name: /Show all points/ })).toBeTruthy()
  })

  it("shows every bullet without a toggle when they fit", () => {
    render(<SummaryCard summary="Short." bullets={BULLETS.slice(0, 2)} />)
    expect(screen.queryByRole("button", { name: /Show all/ })).toBeNull()
    expect(screen.getByText("Churn fell to 1.9%.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(summaryCardVariants({})).toContain("rounded-2xl")
    expect(summaryCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("SummaryCardExample", () => {
  it("expands via the example readout button", () => {
    render(<Example />)
    expect(screen.getByText(/Collapsed/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Show all points/ }))
    expect(screen.getByText(/Expanded/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
