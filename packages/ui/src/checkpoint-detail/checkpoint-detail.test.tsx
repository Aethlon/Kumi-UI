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

  it("moves the surface through restoring → restored with animated state", () => {
    vi.useFakeTimers()
    const { container } = render(
      <CheckpointDetail
        checkpoint={{ id: "cp_7", label: "Branch cut", time: "00:01:10" }}
      />,
    )
    const surface = container.querySelector('[data-slot="checkpoint-detail"]') as HTMLElement
    expect(surface.dataset.state).toBe("saved")
    const button = screen.getByRole("button", { name: /Restore checkpoint/ })
    expect(button.className).toContain("min-h-11")

    fireEvent.click(button)
    expect(surface.dataset.state).toBe("restoring")

    act(() => { vi.advanceTimersByTime(800) })
    expect(surface.dataset.state).toBe("restored")
    expect(screen.getByText("RESTORED")).toBeTruthy()
    const check = screen.getByRole("button", { name: /^Restored/ }).querySelector(".s02-check-pop")
    expect(check).toBeTruthy()
  })

  it("keeps the empty state on a staged reveal", () => {
    const { container } = render(<CheckpointDetail checkpoint={null} />)
    expect(container.querySelector('[data-state="empty"] .s02-reveal')).toBeTruthy()
  })
})
