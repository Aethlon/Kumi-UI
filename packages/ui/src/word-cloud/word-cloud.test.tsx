import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WordCloud } from "./word-cloud"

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
  })

  it("renders an empty state with no words", () => {
    render(<WordCloud words={[]} />)
    expect(screen.getByText("No words to display.")).toBeTruthy()
  })
})
