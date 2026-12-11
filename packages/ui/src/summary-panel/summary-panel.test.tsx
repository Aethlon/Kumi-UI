import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SummaryPanel } from "./summary-panel"
import { summaryPanelVariants } from "./summary-panel.variants"
import Example from "./examples/summary-panel"

const SECTIONS = [
  {
    id: "highlights",
    title: "Highlights",
    body: "Revenue grew while churn fell.",
    bullets: ["Revenue +8% QoQ.", "Churn at 1.9%."],
  },
  {
    id: "risks",
    title: "Risks",
    body: "Two enterprise deals slipped to Q4.",
  },
]

describe("SummaryPanel", () => {
  it("renders the first section with tab semantics", () => {
    const { container } = render(<SummaryPanel sections={SECTIONS} />)
    expect(container.querySelector('[data-slot="summary-panel"]')).toBeTruthy()
    expect(
      screen.getByRole("tab", { name: /Highlights/ }).getAttribute("aria-selected"),
    ).toBe("true")
    expect(screen.getByText("Revenue grew while churn fell.")).toBeTruthy()
    expect(screen.getByText("Revenue +8% QoQ.")).toBeTruthy()
  })

  it("switches sections on tab click and fires the callback", () => {
    const onSectionChange = vi.fn()
    render(<SummaryPanel sections={SECTIONS} onSectionChange={onSectionChange} />)
    fireEvent.click(screen.getByRole("tab", { name: /Risks/ }))
    expect(onSectionChange).toHaveBeenCalledWith("risks")
    expect(screen.getByText("Two enterprise deals slipped to Q4.")).toBeTruthy()
    expect(
      screen.getByRole("tab", { name: /Risks/ }).getAttribute("aria-selected"),
    ).toBe("true")
    expect(screen.queryByText("Revenue grew while churn fell.")).toBeNull()
  })

  it("moves selection with arrow keys and roves tabIndex", () => {
    const onSectionChange = vi.fn()
    render(<SummaryPanel sections={SECTIONS} onSectionChange={onSectionChange} />)
    const highlights = screen.getByRole("tab", { name: /Highlights/ })
    const risks = screen.getByRole("tab", { name: /Risks/ })
    expect(highlights.getAttribute("tabindex")).toBe("0")
    expect(risks.getAttribute("tabindex")).toBe("-1")
    expect(highlights.className).toContain("min-h-11")
    fireEvent.keyDown(highlights, { key: "ArrowRight" })
    expect(onSectionChange).toHaveBeenCalledWith("risks")
    expect(screen.getByRole("tab", { name: /Risks/ }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("tab", { name: /Risks/ }).getAttribute("tabindex")).toBe("0")
  })

  it("renders the empty state", () => {
    render(<SummaryPanel sections={[]} emptyLabel="Nothing summarised." />)
    expect(screen.getByText("Nothing summarised.")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(summaryPanelVariants({})).toContain("rounded-2xl")
    expect(summaryPanelVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("SummaryPanelExample", () => {
  it("switches sections from the example tabs", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("tab", { name: /Decisions/ }))
    expect(screen.getByText(/saved budget funds/)).toBeTruthy()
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
