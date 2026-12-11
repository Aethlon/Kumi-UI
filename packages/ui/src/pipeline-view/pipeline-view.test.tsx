import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PipelineView } from "./pipeline-view"
import { pipelineViewVariants } from "./pipeline-view.variants"
import Example from "./examples/pipeline-view"

describe("PipelineView", () => {
  it("renders stage rows with statuses and durations, and selects a stage", () => {
    const onSelectStage = vi.fn()
    render(<PipelineView onSelectStage={onSelectStage} />)
    expect(screen.getByText("RUN #4821")).toBeTruthy()
    expect(screen.getByText("3/5 PASSED")).toBeTruthy()
    expect(screen.getByText("3m 44s")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Unit tests, passed/ }))
    expect(onSelectStage).toHaveBeenCalledWith(expect.objectContaining({ id: "test" }), 2)
    expect(screen.getByText("312 passed, 0 failed")).toBeTruthy()
  })

  it("reports failures in the header summary", () => {
    render(
      <PipelineView
        stages={[
          { id: "a", label: "Build", status: "passed", duration: "1m" },
          { id: "b", label: "Test", status: "failed", duration: "2m" },
        ]}
      />,
    )
    expect(screen.getByText(/1\/2 PASSED · 1 FAILED/)).toBeTruthy()
    expect(pipelineViewVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("stage rows are 44px press targets with a focus equivalent", () => {
    render(<PipelineView />)
    const row = screen.getByRole("button", { name: /Unit tests, passed/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("focus-visible:bg-accent/60")
    expect(screen.getByRole("button", { name: /Build, running/ }).textContent).toContain("RUNNING")
  })

  it("example readout follows stage selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Lint, passed/ }))
    expect(screen.getByText("SELECTED STAGE / LINT")).toBeTruthy()
  })
})
