import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FloatingPanel } from "./floating-panel"

afterEach(cleanup)

describe("FloatingPanel", () => {
  it("opens from its trigger and closes with Escape", async () => {
    render(
      <FloatingPanel title="Relay RELAY-0420" meta="REL-0420 / live">
        <p>Live summary</p>
      </FloatingPanel>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open panel" }))
    const dialog = await screen.findByRole("dialog", {
      name: "Relay RELAY-0420",
    })
    expect(dialog.textContent).toContain("REL-0420 / live")
    expect(dialog.textContent).toContain("Live summary")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Relay RELAY-0420" })
      ).toBeNull()
    })
  })

  it("calls onOpenChange(false) from the close button", async () => {
    const onOpenChange = vi.fn()
    render(
      <FloatingPanel
        open
        triggerLabel={null}
        title="Relay RELAY-0420"
        onOpenChange={onOpenChange}
      >
        Summary
      </FloatingPanel>
    )

    await screen.findByRole("dialog", { name: "Relay RELAY-0420" })
    fireEvent.click(screen.getByRole("button", { name: "Close panel" }))

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
