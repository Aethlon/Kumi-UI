import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickActions } from "./quick-actions"
import { quickActionsVariants } from "./quick-actions.variants"
import Example from "./examples/quick-actions"

describe("QuickActions", () => {
  it("opens the cluster and fires the chosen action", () => {
    const onAction = vi.fn()
    render(<QuickActions onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Quick actions" }))
    expect(screen.getByText("4 ACTIONS")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /New relay/ }))
    expect(onAction).toHaveBeenCalledWith("new-relay", expect.objectContaining({ label: "New relay" }))
  })

  it("disabled actions stay disabled", () => {
    render(<QuickActions defaultOpen actions={[{ id: "x", label: "Locked", disabled: true }]} />)
    expect((screen.getByRole("button", { name: /Locked/ }) as HTMLButtonElement).disabled).toBe(true)
    expect(quickActionsVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows the action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Quick actions" }))
    fireEvent.click(screen.getByRole("button", { name: /Invite/ }))
    expect(screen.getByText("LAST ACTION / INVITE")).toBeTruthy()
  })
})
