import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunLogPanel } from "./run-log-panel"
import { runLogPanelVariants } from "./run-log-panel.variants"
import Example from "./examples/run-log-panel"

const LINES = [
  { time: "08:42:01", level: "info" as const, message: "started" },
  { time: "08:42:02", level: "error" as const, message: "boom" },
  { time: "08:42:03", level: "success" as const, message: "recovered" },
]

describe("RunLogPanel", () => {
  it("renders rows with level badges and counts", () => {
    render(<RunLogPanel lines={LINES} />)
    expect(screen.getByText("boom")).toBeTruthy()
    expect(screen.getByText("ERROR")).toBeTruthy()
    expect(screen.getByText("3/3")).toBeTruthy()
  })

  it("filters by level via pressed chips", () => {
    render(<RunLogPanel lines={LINES} />)
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getByText("boom")).toBeTruthy()
    expect(screen.queryByText("started")).toBeNull()
    expect(screen.getByText("1/3")).toBeTruthy()
  })

  it("shows empty and unmatched states", () => {
    const { unmount } = render(<RunLogPanel lines={[]} />)
    expect(screen.getByText("No log lines yet.")).toBeTruthy()
    unmount()
    render(<RunLogPanel lines={LINES} initialFilter="warn" />)
    expect(screen.getByText("No log lines match this filter.")).toBeTruthy()
  })

  it("supports the quiet variant and example appends lines", () => {
    expect(runLogPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Append line/ }))
    expect(screen.getByText(/LINES \/ 6/)).toBeTruthy()
    expect(screen.getByText(/Citation check failed/)).toBeTruthy()
  })
})
