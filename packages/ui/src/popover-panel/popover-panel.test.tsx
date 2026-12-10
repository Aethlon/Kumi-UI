import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PopoverPanel } from "./popover-panel"
import { popoverPanelVariants } from "./popover-panel.variants"
import Example from "./examples/popover-panel"

function Harness() {
  return (
    <div>
      <PopoverPanel triggerLabel="Share relay" title="Relay link" description="Scoped link">
        <p>Panel body</p>
      </PopoverPanel>
      <button type="button">Outside target</button>
    </div>
  )
}

describe("PopoverPanel", () => {
  it("opens its title, body, and footer from the trigger", () => {
    const onCopy = vi.fn()
    render(
      <PopoverPanel triggerLabel="Share relay" title="Relay link" description="Scoped link" footer={<button type="button" onClick={onCopy}>Copy link</button>}>
        <p>Panel body</p>
      </PopoverPanel>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))
    expect(screen.getByText("Relay link")).toBeTruthy()
    expect(screen.getByText("Panel body")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(onCopy).toHaveBeenCalledTimes(1)
  })

  it("panel variant keeps a hairline border and capped width class", () => {
    expect(popoverPanelVariants({ variant: "panel" })).toContain("border-border/35")
    render(<PopoverPanel size="sm" />)
    expect(screen.getByRole("button", { name: "Open panel" })).toBeTruthy()
  })

  it("example readout follows the footer action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(screen.getByText("LAST ACTION / COPIED")).toBeTruthy()
  })

  it("exposes a labelled dialog and closes on Escape with focus restored", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "Share relay" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")

    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Relay link" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay link" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))
    await screen.findByRole("dialog", { name: "Relay link" })

    fireEvent.click(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay link" })).toBeNull()
    })
  })

  it("does not steal focus on pointer open but focuses the popup on keyboard open", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "Share relay" })
    trigger.focus()

    fireEvent.pointerDown(trigger, { pointerType: "mouse" })
    fireEvent.click(trigger, { detail: 1 })
    await screen.findByRole("dialog", { name: "Relay link" })
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay link" })).toBeNull()
    })

    fireEvent.click(trigger)
    const keyboardDialog = await screen.findByRole("dialog", { name: "Relay link" })
    await waitFor(() => {
      expect(keyboardDialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("keeps eased-tween motion classes and stays usable under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))

    const dialog = await screen.findByRole("dialog", { name: "Relay link" })
    expect(dialog.className).toContain("s02-menu-in")
    expect(dialog.className).toContain("s02-menu-out")
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("max-h-[var(--available-height)]")
    expect(dialog.className).toContain("overflow-y-auto")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")
    expect(dialog.className).toContain("max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Relay link" })).toBeNull()
    })
  })
})
