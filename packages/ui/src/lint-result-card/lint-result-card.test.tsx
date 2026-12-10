import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LintResultCard } from "./lint-result-card"

const FINDINGS = [
  {
    id: "f1",
    rule: "no-unused-vars",
    message: "'theme' is defined but never used",
    severity: "error" as const,
    file: "src/a.ts",
    line: 12,
    column: 9,
  },
  {
    id: "f2",
    rule: "prefer-const",
    message: "Prefer const over let",
    severity: "warning" as const,
    file: "src/b.ts",
    line: 3,
  },
]

describe("LintResultCard", () => {
  it("renders findings with severity badges, rules and locations", () => {
    const { container } = render(<LintResultCard findings={FINDINGS} />)
    expect(screen.getByText("'theme' is defined but never used")).toBeTruthy()
    expect(screen.getByText("error")).toBeTruthy()
    expect(screen.getByText("warning")).toBeTruthy()
    expect(screen.getByText(/no-unused-vars · src\/a\.ts:12:9/)).toBeTruthy()
    expect(screen.getByText("1e · 1w · 0i")).toBeTruthy()
    expect(container.querySelector('[data-slot="lint-result-card"]')).toBeTruthy()
  })

  it("calls onFindingSelect when a finding row is clicked", () => {
    const onFindingSelect = vi.fn()
    render(<LintResultCard findings={FINDINGS} onFindingSelect={onFindingSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /'theme' is defined/ }))
    expect(onFindingSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "f1" }))
  })

  it("marks the selected row pressed and staggers the list entrance", () => {
    const { container } = render(<LintResultCard findings={FINDINGS} onFindingSelect={() => undefined} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const row = screen.getByRole("button", { name: /'theme' is defined/ })
    expect(row.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(row)
    expect(row.getAttribute("aria-pressed")).toBe("true")
    expect(row.className).toContain("bg-accent/70")
    expect(row.className).toContain("min-h-11")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })

  it("renders an empty state", () => {
    render(<LintResultCard findings={[]} />)
    expect(screen.getByText("No lint findings.")).toBeTruthy()
  })
})
