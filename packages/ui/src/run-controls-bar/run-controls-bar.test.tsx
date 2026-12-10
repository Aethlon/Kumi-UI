import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunControlsBar } from "./run-controls-bar"
import { runControlsBarVariants } from "./run-controls-bar.variants"
import Example from "./examples/run-controls-bar"

describe("RunControlsBar", () => {
  it("paused run swaps Pause for Resume and reports both", () => {
    const onPause = vi.fn()
    const onResume = vi.fn()
    render(<RunControlsBar runId="RUN-9" onPause={onPause} onResume={onResume} />)
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(onPause).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: /Resume/ }))
    expect(onResume).toHaveBeenCalledTimes(1)
  })

  it("stop is terminal but restart returns to running", () => {
    const onStop = vi.fn()
    const onRestart = vi.fn()
    const onStateChange = vi.fn()
    render(<RunControlsBar onStop={onStop} onRestart={onRestart} onStateChange={onStateChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Stop/ }))
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(onStateChange).toHaveBeenCalledWith("stopped")
    expect((screen.getByRole("button", { name: /Stop/ }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: /Restart/ }))
    expect(onRestart).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/RUN-0420 · RUNNING/)).toBeTruthy()
  })

  it("supports the inset variant", () => {
    expect(runControlsBarVariants({ variant: "inset" })).toContain("border-border/25")
    render(<RunControlsBar variant="quiet" />)
    expect(screen.getByRole("button", { name: /Pause/ })).toBeTruthy()
  })

  it("example readout follows transport state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(screen.getByText(/STATE \/ PAUSED/)).toBeTruthy()
  })
})
