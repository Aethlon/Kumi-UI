import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EditedMessage } from "./edited-message"

describe("EditedMessage", () => {
  it("renders body with (edited) label and dotmatrix time", () => {
    render(<EditedMessage sender="Mira" time="09:12">Final copy</EditedMessage>)
    expect(screen.getByText("Final copy")).toBeTruthy()
    expect(screen.getByText("(edited)")).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
  })
  it("toggles history and notifies", () => {
    const onShow = vi.fn()
    render(<EditedMessage history={[{ text: "Old copy", time: "09:00" }]} onShowHistoryChange={onShow}>New copy</EditedMessage>)
    expect(screen.queryByText("Old copy")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /view history/i }))
    expect(screen.getByText("Old copy")).toBeTruthy()
    expect(onShow).toHaveBeenCalledWith(true)
    fireEvent.click(screen.getByRole("button", { name: /hide history/i }))
    expect(screen.queryByText("Old copy")).toBeNull()
  })
  it("renders no history toggle without history", () => {
    render(<EditedMessage>Only current</EditedMessage>)
    expect(screen.queryByRole("button")).toBeNull()
  })
})
