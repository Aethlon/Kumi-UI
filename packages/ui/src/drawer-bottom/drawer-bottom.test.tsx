import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DrawerBottom } from "./drawer-bottom"

afterEach(cleanup)

describe("DrawerBottom", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <DrawerBottom title="Relay actions" meta="REL-0420 / ready">
        <p>Pause reporting</p>
      </DrawerBottom>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open actions" }))
    const dialog = await screen.findByRole("dialog", { name: "Relay actions" })
    expect(dialog.textContent).toContain("REL-0420 / ready")
    expect(dialog.textContent).toContain("Pause reporting")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay actions" })).toBeNull()
    })
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <DrawerBottom
        open
        triggerLabel={null}
        title="Relay actions"
        onOpenChange={onOpenChange}
      >
        Actions
      </DrawerBottom>
    )

    await screen.findByRole("dialog", { name: "Relay actions" })
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
