import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WordCloud } from "./word-cloud"
import Example from "./examples/word-cloud"

const words = [
  { text: "telemetry", weight: 42, hint: "mentions this week" },
  { text: "latency", weight: 18 },
  { text: "retry", weight: 7 },
]

describe("WordCloud", () => {
  it("renders weighted words with larger type for heavier weights", () => {
    render(<WordCloud words={words} />)
    const heavy = screen.getByRole("button", { name: /telemetry/ })
    const light = screen.getByRole("button", { name: /retry/ })
    expect(parseFloat(heavy.style.fontSize)).toBeGreaterThan(parseFloat(light.style.fontSize))
  })

  it("selects a word and shows its weight readout", () => {
    const onWordSelect = vi.fn()
    render(<WordCloud words={words} onWordSelect={onWordSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /latency/ }))
    expect(onWordSelect).toHaveBeenCalledWith(expect.objectContaining({ text: "latency" }))
    expect(screen.getByText(/weight/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /latency/ }).getAttribute("aria-pressed")).toBe("true")
    // jsdom reports reduced motion, so the Count Up snaps to the final weight.
    expect(document.querySelector('[data-slot="word-cloud-weight"]')?.textContent).toBe("18")
  })

  it("gives every word a 44px eased press target with a focus lift equivalent", () => {
    render(<WordCloud words={words} />)
    const word = screen.getByRole("button", { name: /telemetry/ })
    expect(word.className).toContain("min-h-11")
    expect(word.className).toContain("active:scale-[0.98]")
    expect(word.className).toContain("ease-[var(--ease-snappy)]")
    const inner = word.firstElementChild
    expect(inner?.className).toContain("group-focus-visible:-translate-y-px")
    expect(inner?.className).toContain("group-hover:-translate-y-px")
  })

  it("renders an empty state with no words", () => {
    render(<WordCloud words={[]} />)
    expect(screen.getByText("No words to display.")).toBeTruthy()
  })

  it("settles the entrance statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<WordCloud words={words} defaultSelectedId="telemetry" />)
    const root = container.querySelector('[data-slot="word-cloud"]')
    expect(root?.getAttribute("data-motion")).toBe("static")
    const buttons = container.querySelectorAll("[data-word]")
    expect(buttons.length).toBe(3)
    buttons.forEach((button, index) => {
      expect(button.getAttribute("data-motion")).toBe("static")
      expect(button.getAttribute("data-word-index")).toBe(String(index))
    })
    // No sheen loop when motion is reduced - the selected word stays plain brand.
    expect(container.querySelector("[data-word-sheen]")).toBeNull()
  })

  it("hands the example loop over when a word is picked", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /latency/ }))
    expect(
      container.querySelector("[data-example='word-cloud']")?.getAttribute("data-handover"),
    ).toBe("true")
    expect(screen.getByRole("button", { name: /latency/ }).getAttribute("aria-pressed")).toBe("true")
  })
})
