import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InboxPanel } from "./inbox-panel"
import { inboxPanelVariants } from "./inbox-panel.variants"
import Example from "./examples/inbox-panel"

const ITEMS = [
  { id: "t1", sender: "Maya Chen", subject: "Relay latency", time: "08:42", unread: true },
  { id: "t2", sender: "CI Bot", subject: "Build passed", time: "MON" },
]

describe("InboxPanel", () => {
  it("replies, marks read, and archives rows through callbacks", () => {
    const onReply = vi.fn()
    const onArchive = vi.fn()
    const onMarkRead = vi.fn()
    render(<InboxPanel items={ITEMS} onReply={onReply} onArchive={onArchive} onMarkRead={onMarkRead} />)
    expect(screen.getByText("1 UNREAD")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark Relay latency as read" }))
    expect(onMarkRead).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }))
    expect(screen.queryByText("1 UNREAD")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Reply to Maya Chen" }))
    expect(onReply).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }))
    fireEvent.click(screen.getByRole("button", { name: "Archive Relay latency" }))
    expect(onArchive).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }))
    expect(screen.queryByText("Relay latency")).toBeNull()
  })

  it("shows the empty label at inbox zero", () => {
    render(<InboxPanel items={[{ id: "t9", sender: "CI Bot", subject: "All green", time: "MON" }]} />)
    fireEvent.click(screen.getByRole("button", { name: "Archive All green" }))
    expect(screen.getByText("Inbox zero. Nothing needs you.")).toBeTruthy()
    expect(inboxPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example readout follows archive", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Archive EU shard capacity" }))
    expect(screen.getByText("LAST ACTION / ARCHIVED T2")).toBeTruthy()
  })

  it("announces the thread summary and keeps 44px mobile targets", () => {
    render(<InboxPanel items={ITEMS} />)
    expect(screen.getByRole("status").textContent).toContain("2 threads, 1 unread")
    expect(screen.getByRole("button", { name: "Reply to Maya Chen" }).className).toContain("max-sm:size-11")
  })
})
