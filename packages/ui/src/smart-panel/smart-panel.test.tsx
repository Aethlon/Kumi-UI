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
    render(<SmartPanel title="Panel" insight="Insight body" points={["Point one"]} />)
    const toggle = screen.getByRole("button", { name: "Collapse insight" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(screen.queryByText("Insight body")).toBeNull()
    expect(screen.getByRole("button", { name: "Expand insight" }).getAttribute("aria-expanded")).toBe(
      "false",
    )
    fireEvent.click(screen.getByRole("button", { name: "Expand insight" }))
    expect(screen.getByText("Insight body")).toBeTruthy()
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
