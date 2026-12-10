import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ConfirmDialog } from "./confirm-dialog"

afterEach(cleanup)

describe("ConfirmDialog", () => {
  it("calls onConfirm and closes when the confirm action is pressed", async () => {
    const onConfirm = vi.fn()
    render(<ConfirmDialog title="Delete relay?" onConfirm={onConfirm} />)

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    const dialog = await screen.findByRole("alertdialog", {
      name: "Delete relay?",
    })
    expect(dialog.getAttribute("aria-modal")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Delete" }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
  })

  it("calls onCancel and closes when cancelled", async () => {
    const onCancel = vi.fn()
    const onConfirm = vi.fn()
    render(
      <ConfirmDialog
        title="Delete relay?"
        onCancel={onCancel}
        onConfirm={onConfirm}
      />
    )

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    await screen.findByRole("alertdialog", { name: "Delete relay?" })

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
  })

  it("closes on Escape and reports the open-state change", async () => {
    const onOpenChange = vi.fn()
    render(
      <ConfirmDialog title="Delete relay?" onOpenChange={onOpenChange} />
    )

    fireEvent.click(screen.getByRole("button", { name: "Delete relay" }))
    await screen.findByRole("alertdialog", { name: "Delete relay?" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("blocks outside press and restores focus to the trigger on close", async () => {
    render(<ConfirmDialog title="Delete relay?" />)

    const trigger = screen.getByRole("button", { name: "Delete relay" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("alertdialog", { name: "Delete relay?" })

    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)
    expect(screen.getByRole("alertdialog", { name: "Delete relay?" })).toBeTruthy()

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Delete relay?" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("uses eased s02 motion with reduced-motion-safe classes and no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<ConfirmDialog title="Delete relay?" defaultOpen triggerLabel={null} />)

    const dialog = await screen.findByRole("alertdialog", { name: "Delete relay?" })
    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]')

    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(overlay?.className).toContain("data-open:s02-overlay-in")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
