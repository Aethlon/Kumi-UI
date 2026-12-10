import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Modal } from "./modal"

afterEach(cleanup)

describe("Modal", () => {
  it("opens from its trigger and closes on Escape", async () => {
    render(
      <Modal title="Create relay" description="Register a channel.">
        Body content
      </Modal>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open modal" }))

    const dialog = await screen.findByRole("dialog", { name: "Create relay" })
    expect(dialog.textContent).toContain("Register a channel.")
    expect(dialog.textContent).toContain("Body content")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Create relay" })).toBeNull()
    })
  })

  it("calls onOpenChange and renders the footer slot when controlled", async () => {
    const onOpenChange = vi.fn()
    render(
      <Modal
        open
        triggerLabel={null}
        onOpenChange={onOpenChange}
        title="Controlled"
        meta="REL-0042"
        footer={<button type="button">Save</button>}
      >
        Controlled body
      </Modal>
    )

    const dialog = await screen.findByRole("dialog", { name: "Controlled" })
    expect(dialog.textContent).toContain("REL-0042")
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy()

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })
})
