import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BatchProgress } from "./batch-progress"
import type { BatchProgressItem } from "./batch-progress.types"

const ITEMS: BatchProgressItem[] = [
  { id: "asking", label: "Asking engines", current: 18, total: 48, status: "running", meta: "ChatGPT, Claude" },
  { id: "daily", label: "Daily run", current: 48, total: 48, status: "done", elapsed: "4 min" },
  { id: "claims", label: "Checking claims", current: 30, total: 48, status: "failed" },
  { id: "weekly", label: "Weekly report", current: 12, total: 48 },
]

describe("BatchProgress", () => {
  it("renders labels, counts and trailing meta", () => {
    render(<BatchProgress items={ITEMS} />)
    expect(screen.getByText("Asking engines")).toBeTruthy()
    expect(screen.getByText("18/48")).toBeTruthy()
    expect(screen.getByText("ChatGPT, Claude")).toBeTruthy()
    expect(screen.getByText("4 min")).toBeTruthy()
    expect(screen.getByText("18 failed")).toBeTruthy()
  })

  it("exposes progressbar semantics per row", () => {
    render(<BatchProgress items={ITEMS} />)
    const bar = screen.getByRole("progressbar", { name: "Daily run" })
    expect(bar.getAttribute("aria-valuenow")).toBe("48")
    expect(bar.getAttribute("aria-valuemax")).toBe("48")
    expect(bar.getAttribute("aria-valuetext")).toBe("48 of 48")
  })

  it("fills dots proportionally to current/total", () => {
    const { container } = render(<BatchProgress items={ITEMS} cells={48} />)
    const bars = container.querySelectorAll('[role="progressbar"]')
    // 18/48 of 48 columns = 18 filled columns x 2 rows = 36 cells.
    expect(bars[0].querySelectorAll("[data-filled]").length).toBe(36)
    // 48/48 = every cell filled.
    expect(bars[1].querySelectorAll("[data-filled]").length).toBe(96)
  })

  it("clamps current beyond total", () => {
    render(<BatchProgress items={[{ id: "over", label: "Over", current: 99, total: 10 }]} />)
    expect(screen.getByText("10/10")).toBeTruthy()
  })

  it("renders nothing when items is empty", () => {
    const { container } = render(<BatchProgress items={[]} />)
    expect(container.querySelector('[data-slot="batch-progress"]')).toBeNull()
    expect(container.textContent).toBe("")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<BatchProgress items={ITEMS} />)
    expect(container.querySelector('[data-slot="batch-progress"]')).toBeTruthy()
  })
})
