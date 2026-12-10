import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunDiff } from "./run-diff"
import { runDiffVariants } from "./run-diff.variants"
import Example from "./examples/run-diff"

const FILES = [
  { path: "src/a.ts", status: "modified" as const, additions: 10, deletions: 2 },
  { path: "src/b.ts", status: "added" as const, additions: 5, deletions: 0 },
  { path: "src/c.ts", status: "deleted" as const, additions: 0, deletions: 7 },
]

describe("RunDiff", () => {
  it("summarises counts and totals", () => {
    render(<RunDiff files={FILES} runsChanged={3} />)
    expect(screen.getByText("src/a.ts")).toBeTruthy()
    expect(screen.getByText("MODIFIED")).toBeTruthy()
    expect(screen.getByText("+15")).toBeTruthy()
    expect(screen.getByText("-9")).toBeTruthy()
    expect(screen.getAllByText("3").length).toBeGreaterThan(0)
  })

  it("selects a file row and reports it", () => {
    const onSelect = vi.fn()
    render(<RunDiff files={FILES} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /src\/b\.ts/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ path: "src/b.ts" }), 1)
    expect(screen.getByText(/src\/b\.ts · ADDED/)).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<RunDiff files={[]} />)
    expect(screen.getByText("No changes in this run.")).toBeTruthy()
  })

  it("supports the inset variant and example appends a file", () => {
    expect(runDiffVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Simulate added file/ }))
    expect(screen.getByText("src/agent/verify.ts")).toBeTruthy()
  })
})
