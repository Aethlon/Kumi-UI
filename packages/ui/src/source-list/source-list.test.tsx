import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SourceList } from "./source-list"
import Example from "./examples/source-list"

const SOURCES = [
  { id: "s1", title: "Older but relevant", url: "https://example.com/a", accessed: "2026-11-01", relevance: 95 },
  { id: "s2", title: "Newer, weaker", url: "https://example.com/b", accessed: "2026-12-10", relevance: 30 },
]

describe("SourceList", () => {
  it("prints relevance meta and sorts by relevance first", () => {
    render(<SourceList sources={SOURCES} />)
    expect(screen.getByText(/RELEVANCE 95/)).toBeTruthy()
    expect(screen.getByText(/ACCESSED 2026-11-01/)).toBeTruthy()
    expect(screen.getByText(/2 SOURCES · 0 PINNED/)).toBeTruthy()
  })

  it("recent sort re-ranks and pin floats a source to the top", () => {
    const onPinToggle = vi.fn()
    render(<SourceList sources={SOURCES} onPinToggle={onPinToggle} />)
    fireEvent.click(screen.getByRole("button", { name: "Recent" }))
    expect(screen.getAllByRole("link")[0]?.textContent).toContain("Newer, weaker")
    fireEvent.click(screen.getByRole("button", { name: /Pin source: Older but relevant/ }))
    expect(onPinToggle).toHaveBeenCalledWith(expect.objectContaining({ id: "s1" }), true)
    expect(screen.getAllByRole("link")[0]?.textContent).toContain("Older but relevant")
    expect(screen.getByText(/1 PINNED/)).toBeTruthy()
  })

  it("example reports pin toggles", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Pin source: Base UI releases/ }))
    expect(screen.getByText(/LAST ACTION \/ PINNED S2/)).toBeTruthy()
  })

  it("carries press feedback, staggered mount and a pin state tween", () => {
    const { container } = render(<SourceList sources={SOURCES} />)
    const pin = screen.getByRole("button", { name: /Pin source: Older but relevant/ })
    expect(pin.className).toContain("min-h-11")
    expect(pin.className).toContain("active:scale-90")
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(container.querySelectorAll('[data-motion="roll"]').length).toBe(1)
    fireEvent.click(pin)
    expect(pin.getAttribute("aria-pressed")).toBe("true")
    expect(pin.parentElement?.className).toContain("ring-2")
    expect(pin.querySelector('[data-motion]')).toBeTruthy()
  })
})
