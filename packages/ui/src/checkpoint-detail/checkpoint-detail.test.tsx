import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CheckpointDetail } from "./checkpoint-detail"
import Example from "./examples/checkpoint-detail"

afterEach(() => { vi.useRealTimers() })

describe("checkpoint-detail", () => {
  it("renders the example snapshot metadata", () => {
    render(<Example />)
    expect(screen.getAllByText("cp_42").length).toBeGreaterThan(0)
    expect(screen.getByText("First patch applied")).toBeTruthy()
  })

  it("restores after the restoring state and calls onRestore", () => {
    vi.useFakeTimers()
    const onRestore = vi.fn()
    render(
      <CheckpointDetail
        checkpoint={{ id: "cp_9", label: "Files mapped", time: "00:03:40", step: 4, branch: "main" }}
        onRestore={onRestore}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Restore checkpoint/ }))
    expect(onRestore).toHaveBeenCalledWith("cp_9")
    expect(screen.getByRole("button", { name: /Restoring/ })).toBeTruthy()
    act(() => { vi.advanceTimersByTime(800) })
    expect(screen.getByRole("button", { name: /^Restored/ })).toBeTruthy()
    expect(screen.getByText(/Run restored to cp_9/)).toBeTruthy()
  })

  it("renders an empty state for a null checkpoint", () => {
    render(<CheckpointDetail checkpoint={null} />)
    expect(screen.getByText("No checkpoint selected")).toBeTruthy()
  })
})
