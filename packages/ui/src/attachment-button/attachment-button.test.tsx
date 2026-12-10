import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AttachmentButton } from "./attachment-button"

afterEach(cleanup)

describe("AttachmentButton", () => {
  it("fires onAttach and shows the count badge", () => {
    const onAttach = vi.fn()
    render(<AttachmentButton count={2} onAttach={onAttach} />)
    const button = screen.getByRole("button", { name: /Attach file, 2 attachments/ })
    expect(screen.getByText("2")).toBeTruthy()
    fireEvent.click(button)
    expect(onAttach).toHaveBeenCalledTimes(1)
  })

  it("disables at capacity and when disabled", () => {
    const onAttach = vi.fn()
    const { rerender } = render(<AttachmentButton count={3} maxCount={3} onAttach={onAttach} />)
    const full = screen.getByRole("button", { name: /Attach/ })
    expect(full).toHaveProperty("disabled", true)
    fireEvent.click(full)
    expect(onAttach).not.toHaveBeenCalled()
    rerender(<AttachmentButton count={0} disabled onAttach={onAttach} />)
    expect(screen.getByRole("button", { name: /Attach file/ })).toHaveProperty("disabled", true)
  })

  it("omits the badge at zero and honours a custom label", () => {
    render(<AttachmentButton label="Add files" count={0} />)
    expect(screen.queryByText("0")).toBeNull()
    expect(screen.getByRole("button", { name: /Attach file/ })).toBeTruthy()
    expect(screen.getByText("Add files")).toBeTruthy()
  })
})
