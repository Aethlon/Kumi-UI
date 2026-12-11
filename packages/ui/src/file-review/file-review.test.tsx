import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FileReview } from "./file-review"

const FILES = [
  { id: "f1", name: "runbook.md", meta: "12 KB" },
  { id: "f2", name: "hero.png", meta: "1.2 MB" },
]

afterEach(cleanup)

describe("FileReview", () => {
  it("approves a file and updates its badge and summary", () => {
    const onStatusChange = vi.fn()
    render(<FileReview label="Uploads" defaultValue={FILES} onStatusChange={onStatusChange} />)
    expect(screen.getByText("0 approved / 0 rejected / 2 pending")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Approve runbook.md" }))
    expect(screen.getByText("approved")).toBeTruthy()
    expect(screen.getByText("1 approved / 0 rejected / 1 pending")).toBeTruthy()
    expect(onStatusChange).toHaveBeenCalledWith(expect.objectContaining({ id: "f1", status: "approved" }), "approved")
  })

  it("rejects a file and can flip the decision", () => {
    render(<FileReview label="Uploads" defaultValue={FILES} />)
    fireEvent.click(screen.getByRole("button", { name: "Reject hero.png" }))
    expect(screen.getByText("rejected")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Approve hero.png" }))
    expect(screen.getByText("1 approved / 0 rejected / 1 pending")).toBeTruthy()
  })

  it("marks each row with its status and gives decisions 44px targets", () => {
    const { container } = render(<FileReview label="Uploads" defaultValue={FILES} />)
    const row = container.querySelector('li[data-status="pending"]')
    expect(row).toBeTruthy()
    const approve = screen.getByRole("button", { name: "Approve runbook.md" })
    expect(approve.className).toContain("min-h-11")
    fireEvent.click(approve)
    expect(container.querySelector('li[data-status="approved"]')).toBeTruthy()
    expect(screen.getByText("approved").parentElement?.className).toContain("s02-pop-in")
  })

  it("shows an empty state with no files", () => {
    render(<FileReview label="Uploads" defaultValue={[]} />)
    expect(screen.getByText("No files waiting for review.")).toBeTruthy()
    expect(screen.getByText("0 approved / 0 rejected / 0 pending")).toBeTruthy()
  })
})
