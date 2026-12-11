import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EvidenceCard } from "./evidence-card"
import Example from "./examples/evidence-card"

const base = {
  title: "Retention schedule v9 §4.2",
  source: { label: "Records policy", host: "policy.example.com", url: "https://example.com/policy" },
  excerpt: "Customer records are retained for seven years after account closure, then anonymised.",
  confidence: 87,
  kind: "document" as const,
}

describe("EvidenceCard", () => {
  it("renders title, source and confidence", () => {
    render(<EvidenceCard {...base} />)
    expect(screen.getByText("Retention schedule v9 §4.2")).toBeTruthy()
    expect(screen.getByText("87%")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("87")
    expect(screen.getByText("OPEN SOURCE")).toBeTruthy()
  })

  it("toggles verified state and reports it", () => {
    const onVerifiedChange = vi.fn()
    render(<EvidenceCard {...base} onVerifiedChange={onVerifiedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Mark verified" }))
    expect(onVerifiedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Verified" })).toBeTruthy()
  })

  it("clamps out-of-range confidence", () => {
    render(<EvidenceCard {...base} confidence={140} />)
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("expands long excerpts on demand", () => {
    const long = "word ".repeat(50).trim()
    render(<EvidenceCard {...base} excerpt={long} />)
    fireEvent.click(screen.getByRole("button", { name: "SHOW FULL EXCERPT" }))
    expect(screen.getByRole("button", { name: "SHOW LESS" })).toBeTruthy()
  })
})
