import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MessagePreview } from "./message-preview"

describe("MessagePreview", () => {
  it("renders sender, preview, time and read receipt", () => {
    render(<MessagePreview sender="Mira" preview="Final draft." time="09:12" readState="read" hasAttachment unreadCount={2} />)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByText("Final draft.")).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByLabelText("Read")).toBeTruthy()
    expect(screen.getByLabelText("Has attachment")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })
  it("fires onSelect and can clear unread in the parent", () => {
    const onSelect = vi.fn()
    render(<MessagePreview sender="Mira" preview="Hi" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
