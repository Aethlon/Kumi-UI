import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UploadQueue } from "./upload-queue"

describe("UploadQueue", () => {
  it("renders per-file progress with a labelled progressbar", () => {
    render(
      <UploadQueue
        items={[{ id: "1", name: "hero.png", size: 819_200, progress: 62, status: "uploading" }]}
      />,
    )
    expect(screen.getByText("hero.png")).toBeTruthy()
    expect(screen.getByText(/800 KB/)).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Upload progress for hero.png" }).getAttribute("aria-valuenow")).toBe("62")
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("UPLOADING")).toBeTruthy()
  })

  it("wires remove, cancel and retry actions to their handlers", () => {
    const onRemove = vi.fn()
    const onCancel = vi.fn()
    const onRetry = vi.fn()
    render(
      <UploadQueue
        items={[
          { id: "1", name: "a.png", progress: 40, status: "uploading" },
          { id: "2", name: "b.pdf", progress: 100, status: "complete" },
          { id: "3", name: "c.zip", status: "error", error: "Network lost" },
        ]}
        onRemove={onRemove}
        onCancel={onCancel}
        onRetry={onRetry}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Cancel upload of a.png" }))
    fireEvent.click(screen.getByRole("button", { name: "Remove b.pdf from queue" }))
    fireEvent.click(screen.getByRole("button", { name: "Retry upload of c.zip" }))
    expect(onCancel).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }))
    expect(onRemove).toHaveBeenCalledWith(expect.objectContaining({ id: "2" }))
    expect(onRetry).toHaveBeenCalledWith(expect.objectContaining({ id: "3" }))
    expect(screen.getByText(/Network lost/)).toBeTruthy()
  })

  it("shows an empty state when there are no items", () => {
    render(<UploadQueue items={[]} emptyLabel="Nothing queued." />)
    expect(screen.getByText("Nothing queued.")).toBeTruthy()
  })

  it("derives complete status from full progress", () => {
    const { container } = render(<UploadQueue items={[{ id: "9", name: "done.txt", progress: 100 }]} />)
    expect(screen.getByText("COMPLETE")).toBeTruthy()
    expect(container.querySelector('[data-status="complete"]')).toBeTruthy()
    expect(screen.queryByRole("progressbar")).toBeNull()
  })
})
