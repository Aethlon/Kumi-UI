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
    expect(dialog.getAttribute("aria-modal")).toBe("true")
    expect(dialog.textContent).toContain("Register a channel.")
    expect(dialog.textContent).toContain("Body content")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Create relay" })).toBeNull()
    })
  })

  it("closes on outside press against the backdrop", async () => {
    render(<Modal title="Create relay">Body</Modal>)

    fireEvent.click(screen.getByRole("button", { name: "Open modal" }))
    await screen.findByRole("dialog", { name: "Create relay" })

    const overlay = document.querySelector('[data-slot="dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Create relay" })).toBeNull()
    })
  })

  it("restores focus to the trigger after closing", async () => {
    render(<Modal title="Create relay">Body</Modal>)

    const trigger = screen.getByRole("button", { name: "Open modal" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Create relay" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Create relay" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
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

  it("keeps its motion on shipped s02 tweens with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Modal title="Motion" defaultOpen triggerLabel={null} />)

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    const overlay = document.querySelector('[data-slot="dialog-overlay"]')

    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(overlay?.className).toContain("data-open:s02-overlay-in")
    expect(overlay?.className).toContain("data-closed:s02-overlay-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
