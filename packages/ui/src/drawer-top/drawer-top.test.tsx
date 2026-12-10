import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DrawerTop } from "./drawer-top"

afterEach(cleanup)

describe("DrawerTop", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <DrawerTop title="Active alerts" meta="ALERTS / 2 open">
        <p>REL-0420 / gap 12m</p>
      </DrawerTop>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open panel" }))
    const dialog = await screen.findByRole("dialog", { name: "Active alerts" })
    expect(dialog.textContent).toContain("ALERTS / 2 open")
    expect(dialog.textContent).toContain("gap 12m")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Active alerts" })).toBeNull()
    })
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <DrawerTop
        open
        triggerLabel={null}
        title="Active alerts"
        onOpenChange={onOpenChange}
      >
        Alerts
      </DrawerTop>
    )

    await screen.findByRole("dialog", { name: "Active alerts" })
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
