import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SheetModal } from "./sheet-modal"

afterEach(cleanup)

describe("SheetModal", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <SheetModal title="Share relay" meta="REL-0420 / link">
        <p>kumi.example/r/rel-0420</p>
      </SheetModal>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }))
    const dialog = await screen.findByRole("dialog", { name: "Share relay" })
    expect(dialog.textContent).toContain("REL-0420 / link")
    expect(dialog.textContent).toContain("rel-0420")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Share relay" })).toBeNull()
    })
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <SheetModal
        open
        triggerLabel={null}
        title="Share relay"
        onOpenChange={onOpenChange}
      >
        Share
      </SheetModal>
    )

    const dialog = await screen.findByRole("dialog", { name: "Share relay" })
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
