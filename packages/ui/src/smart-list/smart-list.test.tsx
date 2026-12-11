import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartList } from "./smart-list"
import type { SmartListItem } from "./smart-list.types"
import Example from "./examples/smart-list"

const ITEMS: SmartListItem[] = [
  { id: "low", title: "Low item", score: 0.3 },
  { id: "high", title: "High item", score: 0.9, description: "Top concern" },
  { id: "mid", title: "Mid item", score: 0.6 },
]

describe("SmartList", () => {
  it("renders its canonical example ranked by score", () => {
    const { container } = render(<Example />)
    const rows = container.querySelectorAll('[data-slot="smart-list-item"]')
    expect(rows).toHaveLength(4)
    expect(screen.getByText("92%")).toBeTruthy()
  })

  it("sorts descending and selects the top row by default", () => {
    const { container } = render(<SmartList items={ITEMS} />)
    const rows = [...container.querySelectorAll('[data-slot="smart-list-item"]')]
    expect(rows[0].textContent).toContain("High item")
    expect(rows[0].getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("#1")).toBeTruthy()
    expect(screen.getByText("90%")).toBeTruthy()
  })

  it("reports selection and moves the pressed state", () => {
    const onSelect = vi.fn()
    render(<SmartList items={ITEMS} sorted={false} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mid item/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "mid" }))
    expect(screen.getByRole("button", { name: /Mid item/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(screen.getByRole("button", { name: /Low item/ }).getAttribute("aria-pressed")).toBe(
      "false",
    )
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /BILLING-0004/ }))
    expect(screen.getByText(/Selected: BILLING-0004 webhook lag/)).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("shows the empty message when there are no items", () => {
    render(<SmartList items={[]} emptyMessage="Nothing ranked." />)
    expect(screen.getByText("Nothing ranked.")).toBeTruthy()
  })
})
