import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartPanel } from "./smart-panel"
import Example from "./examples/smart-panel"

describe("SmartPanel", () => {
  it("renders its canonical example with points", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="smart-panel"]')).toBeTruthy()
    expect(screen.getByText("Restore jitter on the checkout retry policy")).toBeTruthy()
    expect(screen.getByText("82%")).toBeTruthy()
  })

  it("collapses and expands the body from the header toggle", () => {
    const { container } = render(
      <SmartPanel title="Panel" insight="Insight body" points={["Point one"]} />,
    )
    const body = container.querySelector('[data-slot="smart-panel-body"]')
    const toggle = screen.getByRole("button", { name: "Collapse insight" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(body?.getAttribute("data-state")).toBe("open")
    fireEvent.click(toggle)
    expect(body?.getAttribute("data-state")).toBe("closed")
    expect(body?.className).toContain("[grid-template-rows:0fr]")
    expect(screen.getByRole("button", { name: "Expand insight" }).getAttribute("aria-expanded")).toBe(
      "false",
    )
    fireEvent.click(screen.getByRole("button", { name: "Expand insight" }))
    expect(body?.getAttribute("data-state")).toBe("open")
    expect(screen.getByText("Insight body")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestion" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/Applied · Checkout retries/)).toBeTruthy()
  })

  it("applies and undoes, reporting through callbacks", () => {
    const onApply = vi.fn()
    const onUndo = vi.fn()
    const { container } = render(
      <SmartPanel title="Panel" insight="Body" onApply={onApply} onUndo={onUndo} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Apply suggestion" }))
    expect(onApply).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="smart-panel"]')?.getAttribute("data-state")).toBe(
      "applied",
    )
    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="smart-panel"]')?.getAttribute("data-state")).toBe(
      "suggested",
    )
  })
})
