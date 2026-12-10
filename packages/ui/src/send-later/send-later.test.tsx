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

  it("morphs the same row between queued and undone", () => {
    const { container } = render(<SendLater message="Ping" scheduledFor="Tomorrow" />)
    const root = container.querySelector('[data-slot="send-later"]')
    expect(root?.getAttribute("data-state")).toBe("queued")
    expect(screen.getByText("Queued")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Undo scheduled send" }))
    expect(root?.getAttribute("data-state")).toBe("undone")
    expect(screen.getByText("Undone")).toBeTruthy()
    expect(screen.getByText("Send later undone.")).toBeTruthy()
    expect(root?.querySelector(".s02-check-pop")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Restore" }))
    expect(root?.getAttribute("data-state")).toBe("queued")
  })

  it("keeps press feedback and 44px touch targets", () => {
    render(<SendLater message="Hi" scheduledFor="Tomorrow" onSendNow={() => undefined} />)
    const undo = screen.getByRole("button", { name: "Undo scheduled send" })
    expect(undo.className).toContain("active:scale-[0.98]")
    expect(undo.className).toContain("max-sm:min-h-11")
    expect(undo.className).toContain("motion-reduce:transition-none")
    expect(screen.getByRole("button", { name: "Send now instead" }).className).toContain("max-sm:min-w-11")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Undo scheduled send" }))
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
