import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunBranchView } from "./run-branch-view"
import Example from "./examples/run-branch-view"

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

  it("renders an empty state with no branches", () => {
    render(<RunBranchView branches={[]} />)
    expect(screen.getByText(/No branches yet/)).toBeTruthy()
  })
})
