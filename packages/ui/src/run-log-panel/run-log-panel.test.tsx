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

  it("marks the newest line for a one-shot entrance and contains its scroll", () => {
    const { container } = render(<RunLogPanel lines={LINES} />)
    const items = container.querySelectorAll("ol > li")
    expect(items.length).toBe(3)
    expect(items[0].getAttribute("data-latest")).toBeNull()
    expect(items[2].getAttribute("data-latest")).toBe("")
    expect(items[2].className).toContain("motion-safe:animate")
    expect(items[2].className).toContain("motion-reduce:animate-none")

    const log = container.querySelector('[role="log"]') as HTMLElement
    expect(log.className).toContain("overscroll-contain")
    expect(log.className).toContain("focus-visible:ring-3")
  })

  it("tweens the visible count and keeps filter chips touch sized", () => {
    render(<RunLogPanel lines={LINES} />)
    expect(screen.getByText("3/3").className).toContain("motion-safe:animate")
    expect(screen.getByRole("button", { name: "Error" }).className).toContain("max-sm:min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getByText("1/3")).toBeTruthy()
  })
})
