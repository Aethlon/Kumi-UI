import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NotificationPanel } from "./notification-panel"
import { notificationPanelVariants } from "./notification-panel.variants"
import Example from "./examples/notification-panel"

const ITEMS = [
  { id: "n1", title: "Deploy finished", time: "08:42", unread: true },
  { id: "n2", title: "Weekly report ready", time: "MON 09:00" },
]

function Harness() {
  return (
    <div>
      <NotificationPanel items={ITEMS} />
      <button type="button">Outside target</button>
    </div>
  )
}

describe("NotificationPanel", () => {
  it("shows the unread count and marks a single item read", () => {
    const onMarkRead = vi.fn()
    render(<NotificationPanel items={ITEMS} onMarkRead={onMarkRead} />)
    fireEvent.click(screen.getByRole("button", { name: /Notifications, 1 unread/ }))
    expect(screen.getByText("Deploy finished")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark Deploy finished as read" }))
    expect(onMarkRead).toHaveBeenCalledWith("n1", expect.objectContaining({ id: "n1" }))
    expect(screen.queryByRole("button", { name: "Mark Deploy finished as read" })).toBeNull()
  })

  it("mark all read clears unread and disables itself", () => {
    const onMarkAllRead = vi.fn()
    render(<NotificationPanel defaultOpen items={ITEMS} onMarkAllRead={onMarkAllRead} />)
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }))
    expect(onMarkAllRead).toHaveBeenCalledWith([expect.objectContaining({ id: "n1" })])
    expect((screen.getByRole("button", { name: "Mark all read" }) as HTMLButtonElement).disabled).toBe(true)
    expect(notificationPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows mark all read", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Notifications, 2 unread/ }))
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }))
    expect(screen.getByText("LAST ACTION / ALL READ")).toBeTruthy()
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Notifications/ })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")

    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Notifications" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Notifications/ }))
    await screen.findByRole("dialog", { name: "Notifications" })

    fireEvent.click(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull()
    })
  })

  it("does not steal focus on pointer open but focuses the list on keyboard open", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Notifications/ })
    trigger.focus()

    fireEvent.pointerDown(trigger, { pointerType: "mouse" })
    fireEvent.click(trigger, { detail: 1 })
    await screen.findByRole("dialog", { name: "Notifications" })
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull()
    })

    fireEvent.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Notifications" })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("keeps staged menu motion and staggered list content, reduced-motion safe", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Notifications/ }))

    const dialog = await screen.findByRole("dialog", { name: "Notifications" })
    expect(dialog.className).toContain("s02-menu-in")
    expect(dialog.className).toContain("s02-menu-out")
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("max-h-[var(--available-height)]")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")
    const list = screen.getByRole("list")
    expect(list.className).toContain("s02-list-in")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull()
    })
  })
})
