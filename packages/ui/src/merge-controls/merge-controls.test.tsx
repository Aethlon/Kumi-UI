import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MergeControls } from "./merge-controls"
import { MergeControlsExample } from "./examples/merge-controls"

describe("MergeControls", () => {
  it("renders a merge button and blocked reason when not mergeable", () => {
    render(<MergeControls canMerge={false} blockedReason="1 check is still running" checksLabel="5/6 CHECKS PASSING" />)
    const merge = screen.getByRole("button", { name: "Merge pull request" })
    expect((merge as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText("1 check is still running")).toBeTruthy()
    expect(screen.getByText("5/6 CHECKS PASSING")).toBeTruthy()
  })

  it("exposes a data-slot and opens the strategy menu", () => {
    const { container } = render(<MergeControls canMerge checksLabel="6/6 CHECKS PASSING" />)
    expect(container.querySelector('[data-slot="merge-controls"]')).toBeTruthy()
    const toggle = screen.getByRole("button", { name: "Merge options" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    const panel = container.querySelector('[role="menu"]')
    expect(panel?.getAttribute("data-closed")).toBeTruthy()
    expect(panel?.hasAttribute("inert")).toBe(true)
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "Merge options" }).getAttribute("aria-expanded")).toBe("true")
    expect(panel?.getAttribute("data-open")).toBeTruthy()
    expect(panel?.hasAttribute("data-closed")).toBe(false)
    expect(panel?.hasAttribute("inert")).toBe(false)
    expect(panel?.className).toContain("opacity-100")
    expect(screen.getByRole("menuitemradio", { name: /Squash and merge/ }).getAttribute("aria-checked")).toBe("false")
    fireEvent.keyDown(container.querySelector('[data-slot="merge-controls"]') as Element, { key: "Escape" })
    expect(panel?.getAttribute("data-closed")).toBeTruthy()
    expect(panel?.className).toContain("opacity-0")
  })

  it("keeps the blocked reason printed with colour only on its dot", () => {
    render(<MergeControls canMerge={false} blockedReason="1 check is still running" />)
    const status = screen.getByText("1 check is still running")
    expect(status.textContent).toBe("1 check is still running")
    expect(status.parentElement?.className).toContain("text-muted-foreground")
    expect(status.parentElement?.querySelector("span.bg-rx-amber")).toBeTruthy()
  })

  it("selects a strategy and merges from the interactive example", () => {
    render(<MergeControlsExample />)
    fireEvent.click(screen.getByRole("button", { name: "Merge options" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Squash and merge/ }))
    expect(screen.getByText(/Strategy:/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Squash and merge" }))
    expect(screen.getByText(/LAST MERGE: MERGE REQUESTED: SQUASH/)).toBeTruthy()
  })

  it("blocks merging when canMerge is false", () => {
    render(<MergeControls canMerge={false} blockedReason="1 check is still running" />)
    expect((screen.getByRole("button", { name: "Merge pull request" }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText("1 check is still running")).toBeTruthy()
  })

  it("example stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<MergeControlsExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Ready to merge.")).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
