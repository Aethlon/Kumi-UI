import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JobRow } from "./job-row"
import { jobRowVariants } from "./job-row.variants"
import Example from "./examples/job-row"

describe("JobRow", () => {
  it("renders name, id, status and duration; retry fires only when failed/cancelled", () => {
    const onRetry = vi.fn()
    const { rerender } = render(
      <JobRow name="Nightly import" jobId="#J-4821" status="failed" duration="04:12" onRetry={onRetry} />,
    )
    expect(screen.getByText("#J-4821")).toBeTruthy()
    expect(screen.getByText("04:12")).toBeTruthy()
    expect(screen.getAllByText("FAILED").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Retry Nightly import" }))
    expect(onRetry).toHaveBeenCalledTimes(1)
    rerender(<JobRow name="Nightly import" status="running" duration="01:00" onRetry={onRetry} />)
    expect(screen.queryByRole("button", { name: "Retry Nightly import" })).toBeNull()
  })

  it("row click selects and variants apply", () => {
    const onSelect = vi.fn()
    render(<JobRow name="Nightly import" status="queued" onSelect={onSelect} />)
    fireEvent.click(screen.getByText("Nightly import"))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(jobRowVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example retry updates status and readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Retry Nightly warehouse import" }))
    expect(screen.getByText("LAST CHANGE / RETRY QUEUED · STATUS / QUEUED")).toBeTruthy()
  })
})
