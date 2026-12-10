import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunHeader } from "./run-header"
import { runHeaderVariants } from "./run-header.variants"
import Example from "./examples/run-header"

describe("RunHeader", () => {
  it("renders title, dotmatrix id, meta and the status pill", () => {
    const { container } = render(
      <RunHeader
        title="Theme toggles wiring"
        runId="#4821"
        status="running"
        subtitle="triggered by Ava"
        meta="started 08:42"
      />,
    )
    expect(container.querySelector('[data-slot="run-header"]')).toBeTruthy()
    expect(screen.getByText("Theme toggles wiring")).toBeTruthy()
    expect(screen.getByText("#4821")).toBeTruthy()
    expect(screen.getByText(/triggered by Ava · started 08:42/)).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("toggles pause internally and reports the change", () => {
    const onPausedChange = vi.fn()
    render(<RunHeader title="Run" status="running" onPausedChange={onPausedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(onPausedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("renders retry and cancel only when callbacks are given", () => {
    const onRetry = vi.fn()
    const onCancel = vi.fn()
    render(<RunHeader title="Run" onRetry={onRetry} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Retry" }))
    fireEvent.click(screen.getByRole("button", { name: "Cancel run" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("hides controls when showControls is false", () => {
    render(<RunHeader title="Run" showControls={false} onRetry={() => {}} />)
    expect(screen.queryByRole("button", { name: "Pause" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(runHeaderVariants({ variant: "plain" })).toContain("border-b")
    expect(runHeaderVariants({ variant: "quiet" })).toContain("border-transparent")
  })

  it("publishes paused state and tweens the pause icon swap", () => {
    const { container } = render(<RunHeader title="Run" status="running" />)
    const header = container.querySelector('[data-slot="run-header"]') as HTMLElement
    expect(header.getAttribute("data-paused")).toBeNull()

    const pause = screen.getByRole("button", { name: "Pause" })
    expect(pause.className).toContain("max-sm:min-h-11")
    expect(pause.querySelector('[data-icon="inline-start"]')?.className).toContain("motion-safe:animate")

    fireEvent.click(pause)
    expect(header.getAttribute("data-paused")).toBe("")
    const resume = screen.getByRole("button", { name: "Resume" })
    expect(resume.getAttribute("aria-pressed")).toBe("true")
    expect(resume.querySelector('[data-icon="inline-start"]')?.className).toContain("motion-safe:animate")
  })

  it("staggers its controls in on mount without hover-only affordances", () => {
    const { container } = render(<RunHeader title="Run" onRetry={() => {}} onCancel={() => {}} />)
    const controls = screen.getByRole("button", { name: "Pause" }).parentElement as HTMLElement
    expect(controls.className).toContain("s02-list-in")
    for (const name of ["Pause", "Retry", "Cancel run"]) {
      expect(screen.getByRole("button", { name }).className).toContain("focus-visible:ring-3")
    }
    expect(container.querySelector('[data-slot="run-header"]')).toBeTruthy()
  })
})

describe("RunHeaderExample", () => {
  it("cancels then retries the run from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel run" }))
    expect(screen.getByText("Cancelled")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Retry" }))
    expect(screen.getByText(/Attempt 2/)).toBeTruthy()
  })
})
