import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunBranchView } from "./run-branch-view"
import Example from "./examples/run-branch-view"

const BRANCHES = [
  { id: "main", label: "main", status: "current" as const, head: "cp_42" },
  { id: "beta", label: "beta-try", status: "running" as const, head: "cp_38", detail: "Trying the compact layout." },
]

describe("run-branch-view", () => {
  it("renders the example and marks the current branch", () => {
    render(<Example />)
    expect(screen.getByText("CURRENT")).toBeTruthy()
    expect(screen.getByRole("button", { name: /main, current branch/ })).toBeTruthy()
  })

  it("selecting a branch updates the detail line", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /^beta-try/ }))
    expect(screen.getByText("Trying the compact layout variant.")).toBeTruthy()
  })

  it("forking a branch adds it as the new current branch", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Fork main" }))
    expect(screen.getByText(/Forked main/)).toBeTruthy()
    expect(screen.getByText("main-fork")).toBeTruthy()
  })

  it("reports selection changes and keeps rows staged in", () => {
    const onSelectBranch = vi.fn()
    const { container } = render(<RunBranchView branches={BRANCHES} onSelectBranch={onSelectBranch} />)
    fireEvent.click(screen.getByRole("button", { name: /^beta-try/ }))
    expect(onSelectBranch).toHaveBeenCalledWith("beta")

    const rows = container.querySelectorAll("ul > li")
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.className).toContain("motion-reduce:animate-none")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")
    expect(container.querySelector('[data-slot="run-branch-view"]')?.getAttribute("data-selected-branch")).toBe("beta")
    expect(container.querySelector("ul > li[data-selected]")).toBeTruthy()
  })

  it("keeps 44px controls and a visible press state", () => {
    render(<RunBranchView branches={BRANCHES} onForkBranch={() => undefined} />)
    const row = screen.getByRole("button", { name: "main, current branch" })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.995]")
    expect(screen.getByRole("button", { name: "Fork main" }).className).toContain("size-11")
  })

  it("renders an empty state with no branches", () => {
    render(<RunBranchView branches={[]} />)
    expect(screen.getByText(/No branches yet/)).toBeTruthy()
  })

  it("renders the final state under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<RunBranchView branches={BRANCHES} />)
    expect(screen.getByText("main")).toBeTruthy()
    expect(screen.getByText("beta-try")).toBeTruthy()
  })
})
