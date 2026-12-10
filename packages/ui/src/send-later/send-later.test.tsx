import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SendLater } from "./send-later"
import Example from "./examples/send-later"

describe("send-later", () => {
  it("renders the queued row in the example", () => {
    render(<Example />)
    expect(screen.getByText(/Weekly digest/)).toBeTruthy()
    expect(screen.getByText(/Scheduled ·/)).toBeTruthy()
  })

  it("undoes, then restores", () => {
    const onUndo = vi.fn()
    const onRestore = vi.fn()
    render(
      <SendLater
        message="Ping the team"
        scheduledFor="Tomorrow · 9:00 AM"
        onUndo={onUndo}
        onRestore={onRestore}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Undo scheduled send" }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Send later undone/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Restore" }))
    expect(onRestore).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/Ping the team/)).toBeTruthy()
  })

  it("fires send-now", () => {
    const onSendNow = vi.fn()
    render(<SendLater message="Hi" scheduledFor="Tomorrow" onSendNow={onSendNow} />)
    fireEvent.click(screen.getByRole("button", { name: "Send now instead" }))
    expect(onSendNow).toHaveBeenCalledTimes(1)
  })
})
