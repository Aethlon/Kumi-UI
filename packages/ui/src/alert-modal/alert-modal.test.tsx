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
    const dialog = await screen.findByRole("dialog", { name: "Saved" })
    expect(dialog.getAttribute("aria-modal")).toBe("true")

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

  it("closes on outside press", async () => {
    render(<AlertModal title="Notice">Body</AlertModal>)

    fireEvent.click(screen.getByRole("button", { name: "Show alert" }))
    await screen.findByRole("dialog", { name: "Notice" })

    const overlay = document.querySelector('[data-slot="dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notice" })).toBeNull()
    })
  })

  it("restores focus to the trigger after closing", async () => {
    render(<AlertModal title="Notice" />)

    const trigger = screen.getByRole("button", { name: "Show alert" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Notice" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Notice" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("uses staged dialog motion with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<AlertModal defaultOpen triggerLabel={null} title="Motion" />)

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
