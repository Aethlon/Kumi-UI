import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickActions } from "./quick-actions"
import { quickActionsVariants } from "./quick-actions.variants"
import Example from "./examples/quick-actions"

const TRIGGER = "Quick actions"

async function openPanel() {
  const trigger = screen.getByRole("button", { name: TRIGGER })
  trigger.focus()
  fireEvent.click(trigger)
  const dialog = await screen.findByRole("dialog")
  return { trigger, dialog }
}

describe("QuickActions", () => {
  it("opens the cluster and fires the chosen action", () => {
    const onAction = vi.fn()
    render(<QuickActions onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    expect(screen.getByText("4 ACTIONS")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /New relay/ }))
    expect(onAction).toHaveBeenCalledWith("new-relay", expect.objectContaining({ label: "New relay" }))
  })

  it("disabled actions stay disabled", () => {
    render(<QuickActions defaultOpen actions={[{ id: "x", label: "Locked", disabled: true }]} />)
    expect((screen.getByRole("button", { name: /Locked/ }) as HTMLButtonElement).disabled).toBe(true)
    expect(quickActionsVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("exposes trigger aria state while the panel is open", async () => {
    render(<QuickActions />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    await openPanel()
    expect(trigger).toHaveAttribute("aria-expanded", "true")
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<QuickActions />)
    const { trigger } = await openPanel()
    fireEvent.keyDown(trigger, { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("closes on outside press", async () => {
    render(<QuickActions />)
    await openPanel()
    fireEvent.click(document.body)
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("honors the controlled open state", () => {
    const { rerender } = render(<QuickActions open />)
    expect(screen.getByRole("dialog")).toBeTruthy()
    rerender(<QuickActions open={false} />)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("drives panel motion from open/closed state and caps width", async () => {
    render(<QuickActions />)
    const { dialog } = await openPanel()
    expect(dialog.className).toContain("data-open:s02-menu-in")
    expect(dialog.className).toContain("data-closed:s02-menu-out")
    expect(dialog.className).not.toContain("s02-pop-in")
    expect(dialog.className).not.toContain("s02-pop-out")
    expect(dialog.className).toContain("origin-(--transform-origin)")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")
    expect(screen.getByRole("button", { name: /New relay/ }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: /New relay/ }).className).toContain("active:bg-accent")
    expect(dialog.className).toContain("max-h-(--available-height)")
    expect(dialog.className).toContain("overflow-y-auto")
    expect(dialog).toHaveAttribute("data-side")
  })

  it("example readout follows the action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.click(screen.getByRole("button", { name: /Invite/ }))
    expect(screen.getByText("LAST ACTION / INVITE")).toBeTruthy()
  })
})
