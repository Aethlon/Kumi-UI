import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UploadProgress } from "./upload-progress"

describe("UploadProgress", () => {
  it("renders a labelled progressbar at the clamped value", () => {
    render(<UploadProgress value={42} title="Uploading assets" />)
    const bar = screen.getByRole("progressbar", { name: "Uploading assets" })
    expect(bar.getAttribute("aria-valuenow")).toBe("42")
    expect(screen.getByText("42%")).toBeTruthy()
    expect(screen.getByText("UPLOADING")).toBeTruthy()
  })

  it("clamps values above 100 and derives a complete status", () => {
    const { container } = render(<UploadProgress value={140} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
    expect(screen.getByText("COMPLETE")).toBeTruthy()
    expect(container.querySelector('[data-status="complete"]')).toBeTruthy()
  })

  it("calls onCancel and hides cancel once complete", () => {
    const onCancel = vi.fn()
    const { rerender } = render(<UploadProgress value={10} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel upload" }))
    expect(onCancel).toHaveBeenCalledTimes(1)

    rerender(<UploadProgress value={100} onCancel={onCancel} />)
    expect(screen.queryByRole("button", { name: "Cancel upload" })).toBeNull()
  })

  it("respects an explicit error status", () => {
    render(<UploadProgress value={63} status="error" />)
    expect(screen.getByText("FAILED")).toBeTruthy()
    expect(screen.getByText("63%")).toBeTruthy()
  })
})
