import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BranchPanel } from "./branch-panel"
import type { BranchPanelBranch } from "./branch-panel.types"

const BRANCHES: BranchPanelBranch[] = [
  { id: "main", name: "main", current: true, upstream: "origin/main", updatedAt: "2h ago" },
  { id: "feat", name: "feat/diff-viewer", ahead: 3, behind: 1, upstream: "origin/feat/diff-viewer" },
]

describe("branch-panel", () => {
  it("renders branches with their tracking counts", () => {
    const { container } = render(<BranchPanel branches={BRANCHES} />)
    expect(container.querySelector('[data-slot="branch-panel"]')).toBeTruthy()
    expect(screen.getByText("2 local")).toBeTruthy()
    expect(screen.getByText("feat/diff-viewer")).toBeTruthy()
    expect(screen.getByText("current")).toBeTruthy()
    expect(screen.getByText("main → origin/main · 2h ago")).toBeTruthy()
  })

  it("selects a branch, moves the pressed state and re-pops the footer", () => {
    const onSelect = vi.fn()
    const { container } = render(<BranchPanel branches={BRANCHES} onSelect={onSelect} />)
    const feat = screen.getByRole("button", { name: /feat\/diff-viewer/ })
    expect(feat.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(feat)

    expect(onSelect).toHaveBeenCalledWith(BRANCHES[1])
    expect(feat.getAttribute("aria-pressed")).toBe("true")
    expect(feat.getAttribute("data-active")).toBe("true")
    expect(screen.getByText(/feat\/diff-viewer → origin\/feat\/diff-viewer/)).toBeTruthy()
    expect(container.querySelector("p.s02-pop-in")).toBeTruthy()
  })

  it("respects a controlled selection", () => {
    render(<BranchPanel branches={BRANCHES} selectedId="feat" />)
    expect(screen.getByRole("button", { name: /feat\/diff-viewer/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /main/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("keeps the list in a staggered entrance and rows 44px on touch", () => {
    const { container } = render(<BranchPanel branches={BRANCHES} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: /feat\/diff-viewer/ }).className).toContain("min-h-11")
  })
})
