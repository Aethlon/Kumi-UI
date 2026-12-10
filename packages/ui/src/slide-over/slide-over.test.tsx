import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SlideOver } from "./slide-over"

afterEach(cleanup)

describe("SlideOver", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <SlideOver title="Relay details" meta="REL-0420 / v3">
        <p>Endpoint / ingest-01</p>
      </SlideOver>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open details" }))
    const dialog = await screen.findByRole("dialog", { name: "Relay details" })
    expect(dialog.textContent).toContain("REL-0420 / v3")
    expect(dialog.textContent).toContain("ingest-01")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay details" })).toBeNull()
    })
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <SlideOver
        open
        triggerLabel={null}
        title="Relay details"
        onOpenChange={onOpenChange}
      >
        Details
      </SlideOver>
    )

    const dialog = await screen.findByRole("dialog", { name: "Relay details" })
    const footerClose = dialog.querySelector(
      '[data-slot="sheet-footer"] button'
    )
    expect(footerClose).toBeTruthy()
    fireEvent.click(footerClose as Element)

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
