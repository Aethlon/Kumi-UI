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
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "Merge options" }).getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("menuitemradio", { name: /Squash and merge/ }).getAttribute("aria-checked")).toBe("false")
  })

  it("selects a strategy and merges from the interactive example", () => {
    render(<MergeControlsExample />)
    fireEvent.click(screen.getByRole("button", { name: "Merge options" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Squash and merge/ }))
    expect(screen.getByText(/Strategy:/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Squash and merge" }))
    expect(screen.getByText(/LAST MERGE: MERGE REQUESTED: SQUASH/)).toBeTruthy()
  })

  it("blocks merging from the interactive example", () => {
    render(<MergeControlsExample />)
    fireEvent.click(screen.getByRole("button", { name: "Check running" }))
    expect((screen.getByRole("button", { name: "Merge pull request" }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText("1 check is still running")).toBeTruthy()
  })
})
