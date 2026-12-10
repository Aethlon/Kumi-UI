import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NotificationPanel } from "./notification-panel"
import { notificationPanelVariants } from "./notification-panel.variants"
import Example from "./examples/notification-panel"

const ITEMS = [
  { id: "n1", title: "Deploy finished", time: "08:42", unread: true },
  { id: "n2", title: "Weekly report ready", time: "MON 09:00" },
]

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
})
