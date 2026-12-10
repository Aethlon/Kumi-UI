import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BranchPanel } from "./branch-panel"

const BRANCHES = [
  { id: "main", name: "main", current: true, ahead: 0, behind: 0, upstream: "origin/main" },
  { id: "feat", name: "feat/diff-viewer-pro", ahead: 3, behind: 1 },
]

describe("BranchPanel", () => {
  it("renders branches, current badge and ahead/behind counts", () => {
    const { container } = render(<BranchPanel branches={BRANCHES} />)
    expect(screen.getByText("main")).toBeTruthy()
    expect(screen.getByText("feat/diff-viewer-pro")).toBeTruthy()
    expect(screen.getByText("current")).toBeTruthy()
    expect(screen.getByText(/↑3/)).toBeTruthy()
    expect(screen.getByText(/↓1/)).toBeTruthy()
    expect(container.querySelector('[data-slot="branch-panel"]')).toBeTruthy()
  })

  it("calls onSelect when a branch row is clicked", () => {
    const onSelect = vi.fn()
    render(<BranchPanel branches={BRANCHES} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /feat\/diff-viewer-pro/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "feat" }))
    expect(screen.getByText(/feat\/diff-viewer-pro.*ahead 3/)).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<BranchPanel branches={[]} />)
    expect(screen.getByText("No branches yet.")).toBeTruthy()
  })
})
