import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DrawerRight } from "./drawer-right"

afterEach(cleanup)

describe("DrawerRight", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <DrawerRight title="Relay inspector" meta="REL-0420">
        <p>Throttle / 62%</p>
      </DrawerRight>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open details" }))
    const dialog = await screen.findByRole("dialog", { name: "Relay inspector" })
    expect(dialog.textContent).toContain("REL-0420")
    expect(dialog.textContent).toContain("Throttle / 62%")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay inspector" })).toBeNull()
    })
  })

  it("calls onOpenChange when the close footer is pressed", async () => {
    const onOpenChange = vi.fn()
    render(
      <DrawerRight
        open
        triggerLabel={null}
        title="Relay inspector"
        onOpenChange={onOpenChange}
      >
        Details
      </DrawerRight>
    )

    await screen.findByRole("dialog", { name: "Relay inspector" })
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
