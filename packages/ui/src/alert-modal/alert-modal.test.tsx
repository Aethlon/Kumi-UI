import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AlertModal } from "./alert-modal"

afterEach(cleanup)

describe("AlertModal", () => {
  it("calls onAction and closes from the acknowledgement button", async () => {
    const onAction = vi.fn()
    render(
      <AlertModal
        title="Saved"
        description="Relay settings were stored."
        tone="success"
        onAction={onAction}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Show alert" }))
    await screen.findByRole("dialog", { name: "Saved" })

    fireEvent.click(screen.getByRole("button", { name: "Got it" }))

    expect(onAction).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Saved" })).toBeNull()
    })
  })

  it("closes on Escape and calls onClose", async () => {
    const onClose = vi.fn()
    render(
      <AlertModal open triggerLabel={null} title="Notice" onClose={onClose} />
    )

    await screen.findByRole("dialog", { name: "Notice" })
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled()
    })
  })
})
