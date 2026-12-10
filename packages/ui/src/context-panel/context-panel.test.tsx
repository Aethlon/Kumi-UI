import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ContextPanel } from "./context-panel"
import { contextPanelVariants } from "./context-panel.variants"
import Example from "./examples/context-panel"

function Harness() {
  return (
    <div>
      <ContextPanel />
      <button type="button">Outside target</button>
    </div>
  )
}

describe("ContextPanel", () => {
  it("opens grouped shortcuts and fires row actions", () => {
    const onAction = vi.fn()
    render(<ContextPanel onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))
    expect(screen.getByText("NAVIGATE")).toBeTruthy()
    expect(screen.getAllByText("Ctrl").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: /Deploy/ }))
    expect(onAction).toHaveBeenCalledWith("deploy", expect.objectContaining({ label: "Deploy" }))
  })

  it("footer button asks for help and panel variant keeps hairline", () => {
    const onAction = vi.fn()
    render(<ContextPanel defaultOpen variant="panel" onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Open help centre" }))
    expect(onAction).toHaveBeenCalledWith("help")
    expect(contextPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows a shortcut row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))
    fireEvent.click(screen.getByRole("button", { name: /Search relays/ }))
    expect(screen.getByText("LAST ACTION / SEARCH")).toBeTruthy()
  })

  it("maps shortcut hints to aria-keyshortcuts on the rows", () => {
    render(<ContextPanel defaultOpen />)
    expect(screen.getByRole("button", { name: /Search relays/ }).getAttribute("aria-keyshortcuts")).toBe("Control+K")
    expect(screen.getByRole("button", { name: /Deploy/ }).getAttribute("aria-keyshortcuts")).toBe("Control+Shift+D")
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Shortcuts/ })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")

    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Keyboard shortcuts" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Keyboard shortcuts" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))
    await screen.findByRole("dialog", { name: "Keyboard shortcuts" })

    fireEvent.click(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Keyboard shortcuts" })).toBeNull()
    })
  })

  it("does not steal focus on pointer open but focuses the popup on keyboard open", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Shortcuts/ })
    trigger.focus()

    fireEvent.pointerDown(trigger, { pointerType: "mouse" })
    fireEvent.click(trigger, { detail: 1 })
    await screen.findByRole("dialog", { name: "Keyboard shortcuts" })
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Keyboard shortcuts" })).toBeNull()
    })

    fireEvent.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Keyboard shortcuts" })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("keeps eased-tween motion classes and stays usable under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))

    const dialog = await screen.findByRole("dialog", { name: "Keyboard shortcuts" })
    expect(dialog.className).toContain("s02-menu-in")
    expect(dialog.className).toContain("s02-menu-out")
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("max-h-[var(--available-height)]")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Keyboard shortcuts" })).toBeNull()
    })
  })
})
