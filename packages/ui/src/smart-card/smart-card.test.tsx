import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartCard } from "./smart-card"
import Example from "./examples/smart-card"

describe("SmartCard", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="smart-card"]')).toHaveLength(2)
    expect(screen.getByText("87%")).toBeTruthy()
  })

  it("renders title, insight, and the confidence meter", () => {
    render(
      <SmartCard
        title="Patch checkout retries"
        insight="Cap retries at three attempts."
        confidence={0.87}
        meta="Insight / RELAY-0420"
      />,
    )
    expect(screen.getByText("Patch checkout retries")).toBeTruthy()
    expect(screen.getByText("Cap retries at three attempts.")).toBeTruthy()
    const meter = screen.getByRole("progressbar", { name: "Confidence" })
    expect(meter.getAttribute("aria-valuenow")).toBe("87")
  })

  it("applies, reports, and undoes", () => {
    const onApply = vi.fn()
    const onUndo = vi.fn()
    const { container } = render(
      <SmartCard title="Patch retries" insight="Body" onApply={onApply} onUndo={onUndo} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(onApply).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="smart-card"]')?.getAttribute("data-state")).toBe(
      "applied",
    )
    expect(screen.getByText(/Applied · Patch retries/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="smart-card"]')?.getAttribute("data-state")).toBe(
      "suggested",
    )
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getAllByRole("button", { name: "Apply" })[0])
    expect(screen.getByText(/Applied · Ship the retry backoff patch/)).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("dismisses from the suggestion state", () => {
    const onDismiss = vi.fn()
    render(<SmartCard title="Patch retries" insight="Body" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Dismissed · Patch retries/)).toBeTruthy()
  })
})
