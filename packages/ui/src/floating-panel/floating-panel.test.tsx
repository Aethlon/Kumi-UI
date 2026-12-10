import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FloatingPanel } from "./floating-panel"
import Example from "./examples/floating-panel"

const TITLE = "Relay RELAY-0420"

function openPanel() {
  const trigger = screen.getByRole("button", { name: "Open panel" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

function pressOutside() {
  fireEvent.pointerDown(document.body)
  fireEvent.pointerUp(document.body)
  fireEvent.click(document.body)
}

describe("FloatingPanel", () => {
  it("opens from its trigger without stealing focus, and closes with Escape", async () => {
    render(
      <FloatingPanel title={TITLE} meta="REL-0420 / live">
        <p>Live summary</p>
      </FloatingPanel>
    )

    const trigger = openPanel()
    const dialog = await screen.findByRole("dialog", { name: TITLE })
    expect(dialog.textContent).toContain("REL-0420 / live")
    expect(dialog.textContent).toContain("Live summary")
    // Non-modal popover: focus stays on the trigger.
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    expect(document.activeElement).toBe(trigger)
  })

  it("dismisses on outside press", async () => {
    render(
      <FloatingPanel title={TITLE}>
        <p>Live summary</p>
      </FloatingPanel>
    )
    openPanel()
    await screen.findByRole("dialog", { name: TITLE })

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("calls onOpenChange(false) from the close button", async () => {
    const onOpenChange = vi.fn()
    render(
      <FloatingPanel open triggerLabel={null} title={TITLE} onOpenChange={onOpenChange}>
        Summary
      </FloatingPanel>
    )

    await screen.findByRole("dialog", { name: TITLE })
    fireEvent.click(screen.getByRole("button", { name: "Close panel" }))

    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  })

  it("keeps its state change inside the example", async () => {
    render(<Example />)
    openPanel()
    await screen.findByRole("dialog", { name: TITLE })

    fireEvent.click(screen.getByRole("switch", { name: "Pin above content" }))
    expect(screen.getByText("Placement / floating")).toBeTruthy()
  })

  it("animates with shipped eased keyframes, safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <FloatingPanel defaultOpen title={TITLE}>
        Summary
      </FloatingPanel>
    )

    const dialog = await screen.findByRole("dialog", { name: TITLE })
    expect(dialog.className).toMatch(/data-open:s02-\w+-in/)
    expect(dialog.className).toMatch(/data-closed:s02-\w+-out/)
    expect(dialog.className).toContain("max-h-(--available-height)")
    expect(dialog.className).toContain("overflow-y-auto")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })
})
