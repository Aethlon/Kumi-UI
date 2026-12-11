import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AuditTrail } from "./audit-trail"
import Example from "./examples/audit-trail"

const entries = [
  { id: "e1", actor: { name: "Mara Jensen" }, action: "created dataset", target: "cohort_q3", timestamp: "2026-09-14 · 08:42", hash: "sha256 · aa11", kind: "creation" as const },
  { id: "e2", actor: { name: "Dev Patel" }, action: "exported dataset", target: "cohort_q3.csv", timestamp: "2026-09-14 · 09:10", hash: "sha256 · bb22", kind: "export" as const },
  { id: "e3", actor: { name: "System policy" }, action: "flagged access", target: "unusual IP", timestamp: "2026-09-14 · 09:31", hash: "sha256 · cc33", kind: "flag" as const, status: "flagged" as const },
]

describe("AuditTrail", () => {
  it("renders entries chronologically with a count", () => {
    render(<AuditTrail entries={entries} />)
    expect(screen.getByText("3 ENTRIES")).toBeTruthy()
    expect(screen.getByText(/created dataset/)).toBeTruthy()
    expect(screen.getByText(/exported dataset/)).toBeTruthy()
  })

  it("centers a per-entry connector on each dot", () => {
    const { container } = render(<AuditTrail entries={entries} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(entries.length - 1)
    const dot = container.querySelector("li > span[class*='size-[11px]']")
    // Class math only (jsdom has no layout): dot mt-4 (16px) + half of 11px = 21.5px center.
    const dotCenterY = Number(dot?.className.match(/mt-(\d+(?:\.\d+)?)/)?.[1]) * 4 + 11 / 2
    expect(Number(rails[0]?.className.match(/top-\[(\d+(?:\.\d+)?)px\]/)?.[1])).toBe(dotCenterY)
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(11 / 2)
    expect(rails[0]?.className).toContain("h-[calc(100%+0.75rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-3")
  })

  it("filters entries by kind", () => {
    render(<AuditTrail entries={entries} />)
    fireEvent.click(screen.getByRole("button", { name: "EXPORTED" }))
    expect(screen.getByText(/exported dataset/)).toBeTruthy()
    expect(screen.queryByText(/created dataset/)).toBeNull()
  })

  it("shows an empty state when nothing matches", () => {
    render(<AuditTrail entries={entries} />)
    fireEvent.click(screen.getByRole("button", { name: "APPROVED" }))
    expect(screen.getByText("No entries match this filter.")).toBeTruthy()
  })

  it("shows an empty state with no entries at all", () => {
    render(<AuditTrail entries={[]} />)
    expect(screen.getByText("No audit entries yet.")).toBeTruthy()
  })

  it("sizes filter chips for touch and staggers entry entrances", () => {
    const { container } = render(<AuditTrail entries={entries} />)
    const chip = screen.getByRole("button", { name: "ALL" })
    expect(chip.className).toContain("min-h-11")
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
  })

  it("example renders the trail and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/created dataset/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("expands beyond the first five entries on demand", () => {
    const many = Array.from({ length: 7 }, (_, i) => ({
      id: `e${i}`,
      actor: { name: `Actor ${i}` },
      action: `did thing ${i}`,
      timestamp: `2026-09-14 · 0${i}:00`,
      hash: `sha256 · f${i}`,
      kind: "change" as const,
    }))
    render(<AuditTrail entries={many} />)
    expect(screen.getByText(/did thing 4/)).toBeTruthy()
    expect(screen.queryByText(/did thing 5/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /SHOW 2 MORE/ }))
    expect(screen.getByText(/did thing 6/)).toBeTruthy()
  })
})
