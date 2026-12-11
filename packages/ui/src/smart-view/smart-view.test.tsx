import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartView } from "./smart-view"
import Example from "./examples/smart-view"

describe("SmartView", () => {
  it("renders its canonical example with the first highlight open", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="smart-view"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="smart-view-highlight"]')).toHaveLength(4)
    expect(screen.getByText(/Visits returned to baseline/)).toBeTruthy()
    expect(screen.getByText("84%")).toBeTruthy()
  })

  it("reveals only the selected highlight detail", () => {
    render(<Example />)
    expect(screen.queryByText(/14 minutes behind/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /Search shard lagging/ }))
    expect(screen.getByText(/14 minutes behind/)).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Search shard lagging/ }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /Search shard lagging/ }))
    expect(screen.getByText(/14 minutes behind/)).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("reports selection through onHighlightSelect", () => {
    const onHighlightSelect = vi.fn()
    render(
      <SmartView
        title="Digest"
        summary="Summary"
        onHighlightSelect={onHighlightSelect}
        highlights={[{ id: "a", title: "Alpha", detail: "Alpha detail" }]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Alpha/ }))
    expect(onHighlightSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByText("Alpha detail")).toBeTruthy()
  })
})
