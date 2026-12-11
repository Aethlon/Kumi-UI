import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TopBar } from "./top-bar"
import Example from "./examples/top-bar"

describe("TopBar", () => {
  it("renders a sticky header landmark with hairline by default", () => {
    const { container } = render(<TopBar>Brand</TopBar>)
    const bar = container.querySelector('[data-slot="top-bar"]')
    expect(bar?.tagName).toBe("HEADER")
    expect(bar?.className).toContain("sticky")
    expect(bar?.className).toContain("border-b")
    expect(bar?.className).toContain("border-border/35")
    expect(bar?.className).not.toContain("backdrop-blur")
    expect(screen.getByText("Brand")).toBeTruthy()
  })

  it("supports fixed positioning with safe-area padding", () => {
    const { container } = render(<TopBar position="fixed">Brand</TopBar>)
    const bar = container.querySelector('[data-slot="top-bar"]')
    expect(bar?.className).toContain("fixed")
    expect(bar?.className).toContain("inset-x-0")
    expect(bar?.className).toContain("top-0")
    expect(container.querySelector('[class*="safe-area-inset-top"]')).toBeTruthy()
  })

  it("renders start/end slots and forwards end actions", () => {
    const onGo = vi.fn()
    render(
      <TopBar
        start={<span>Workspace</span>}
        end={
          <button type="button" onClick={onGo}>
            Notify
          </button>
        }
      />,
    )
    expect(screen.getByText("Workspace")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Notify" }))
    expect(onGo).toHaveBeenCalledTimes(1)
  })

  it("tweens surface changes with an eased color transition", () => {
    const { container } = render(<TopBar>Brand</TopBar>)
    const bar = container.querySelector('[data-slot="top-bar"]')
    expect(bar?.className).toContain("transition-[background-color,border-color]")
    expect(bar?.className).toContain("ease-[var(--ease-snappy)]")
    expect(bar?.className).toContain("motion-reduce:transition-none")
  })

  it("moves the active route on click in the living example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: "Runs" }))
    expect(screen.getByRole("link", { name: "Runs" })).toHaveAttribute("aria-current", "page")
    expect(screen.getByRole("link", { name: "Runs" }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("applies the muted variant fill", () => {
    const { container } = render(<TopBar variant="muted">Brand</TopBar>)
    expect(container.querySelector('[data-slot="top-bar"]')?.className).toContain("bg-muted/60")
  })
})
