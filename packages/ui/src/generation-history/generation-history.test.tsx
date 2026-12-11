import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerationHistory } from "./generation-history"
import Example from "./examples/generation-history"

const items = [
  { id: "a", prompt: "alpha run", timestamp: "08:42", seed: 1, status: "done" as const },
  { id: "b", prompt: "beta run", timestamp: "08:40", seed: 2, status: "failed" as const },
]

describe("GenerationHistory", () => {
  it("renders rows with dotmatrix timestamps and selects one", () => {
    const onSelect = vi.fn()
    render(<GenerationHistory items={items} onSelect={onSelect} />)
    expect(screen.getByText("08:42")).toBeTruthy()
    fireEvent.click(screen.getByRole("option", { name: /alpha run/i }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByRole("option", { name: /alpha run/i }).getAttribute("aria-selected")).toBe("true")
  })

  it("filters by controlled status", () => {
    render(<GenerationHistory items={items} filter="failed" />)
    expect(screen.queryByText("alpha run")).toBeNull()
    expect(screen.getByText("beta run")).toBeTruthy()
  })

  it("staggers rows on filter change and gives rows a 44px press target", () => {
    const { container } = render(<GenerationHistory items={items} />)
    expect(container.querySelector('[role="listbox"]')?.className).toContain("s02-list-in")
    const row = screen.getByRole("option", { name: /alpha run/i })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.98]")
    // Status colour always rides with a printed word.
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Failed")).toBeTruthy()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generation-history"]')).toBeTruthy()
  })
})
