import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PrStatus } from "./pr-status"

const CHECKS = [
  { id: "ci", name: "CI / vitest", state: "pass" as const, duration: "2m 14s" },
  { id: "lint", name: "Lint", state: "fail" as const, detail: "2 errors" },
  { id: "types", name: "Typecheck", state: "running" as const },
]

describe("PrStatus", () => {
  it("renders each check with its state and an overall failing badge", () => {
    const { container } = render(<PrStatus checks={CHECKS} />)
    expect(screen.getByText("CI / vitest")).toBeTruthy()
    expect(screen.getByText(/passed · 2m 14s/)).toBeTruthy()
    expect(screen.getByText(/failed/)).toBeTruthy()
    expect(screen.getByText("2 errors")).toBeTruthy()
    expect(screen.getByText("failing")).toBeTruthy()
    expect(screen.getByText("1/3 passed")).toBeTruthy()
    expect(container.querySelector('[data-slot="pr-status"]')).toBeTruthy()
    expect(container.querySelector('[data-overall="failing"]')).toBeTruthy()
  })

  it("calls onRerun when Re-run checks is clicked", () => {
    const onRerun = vi.fn()
    render(<PrStatus checks={CHECKS} onRerun={onRerun} />)
    fireEvent.click(screen.getByRole("button", { name: /Re-run checks/ }))
    expect(onRerun).toHaveBeenCalledTimes(1)
  })

  it("renders an empty state", () => {
    render(<PrStatus checks={[]} />)
    expect(screen.getByText("No checks reported yet.")).toBeTruthy()
  })

  it("staggers rows, tweens state icons and sizes the rerun target for touch", () => {
    const { container } = render(<PrStatus checks={CHECKS} onRerun={() => {}} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const icon = container.querySelector("span[data-state]") as HTMLElement
    expect(icon.className).toContain("[animation:s02-item-in_200ms_var(--ease-snappy)_both]")
    expect(screen.getByRole("button", { name: /Re-run checks/ }).className).toContain(
      "max-sm:min-h-11",
    )
  })
})
