import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PromptModal } from "./prompt-modal"

afterEach(cleanup)

describe("PromptModal", () => {
  it("submits the entered value and closes", async () => {
    const onSubmit = vi.fn()
    render(
      <PromptModal title="Rename relay" label="Relay name" onSubmit={onSubmit} />
    )

    fireEvent.click(screen.getByRole("button", { name: "Rename relay" }))
    await screen.findByRole("dialog", { name: "Rename relay" })

    const input = screen.getByLabelText("Relay name")
    fireEvent.change(input, { target: { value: "relay-beta" } })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onSubmit).toHaveBeenCalledWith("relay-beta")
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Rename relay" })).toBeNull()
    })
  })

  it("keeps submit disabled while the required value is empty", async () => {
    render(<PromptModal title="Rename relay" label="Relay name" />)

    fireEvent.click(screen.getByRole("button", { name: "Rename relay" }))
    await screen.findByRole("dialog", { name: "Rename relay" })

    expect(
      (screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled
    ).toBe(true)

    fireEvent.change(screen.getByLabelText("Relay name"), {
      target: { value: "relay-beta" },
    })

    expect(
      (screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled
    ).toBe(false)
  })

  it("focuses the field on open and restores the trigger on Escape", async () => {
    render(<PromptModal title="Rename relay" label="Relay name" />)

    const trigger = screen.getByRole("button", { name: "Rename relay" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Rename relay" })

    const input = screen.getByLabelText("Relay name")
    await waitFor(() => {
      expect(document.activeElement).toBe(input)
    })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Rename relay" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<PromptModal title="Rename relay" label="Relay name" />)

    fireEvent.click(screen.getByRole("button", { name: "Rename relay" }))
    await screen.findByRole("dialog", { name: "Rename relay" })

    const overlay = document.querySelector('[data-slot="dialog-overlay"]')
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Rename relay" })).toBeNull()
    })
  })

  it("uses staged dialog motion with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <PromptModal title="Motion" label="Value" defaultOpen triggerLabel={null} />
    )

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
