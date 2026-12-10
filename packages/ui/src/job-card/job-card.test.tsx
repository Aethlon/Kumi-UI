import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JobCard } from "./job-card"
import { jobCardVariants } from "./job-card.variants"
import Example from "./examples/job-card"

describe("JobCard", () => {
  it("renders running status, progress and duration", () => {
    render(<JobCard />)
    expect(screen.getByText("#J-4821 · STARTED 08:31")).toBeTruthy()
    expect(screen.getByText(/Loading 18,240 of 29,400 rows/)).toBeTruthy()
    expect(screen.getByText("04:12")).toBeTruthy()
    expect(screen.getByText("RUNNING")).toBeTruthy()
  })

  it("failed jobs get a retry action, running jobs a cancel action", () => {
    const onRetry = vi.fn()
    const onCancel = vi.fn()
    const { rerender } = render(<JobCard status="failed" onRetry={onRetry} onCancel={onCancel} />)
    expect(screen.queryByRole("button", { name: "Cancel job" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Retry job" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    rerender(<JobCard status="running" onRetry={onRetry} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel job" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(jobCardVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example cancel updates status and readout, then retry requeues", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel job" }))
    expect(screen.getByText("CANCELLED")).toBeTruthy()
    expect(screen.getByText("LAST CHANGE / CANCELLED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Retry job" }))
    expect(screen.getByText("QUEUED")).toBeTruthy()
    expect(screen.getByText("LAST CHANGE / RETRY QUEUED")).toBeTruthy()
  })
})
