import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlideOver } from "./slide-over"
import Example from "./examples/slide-over"

function openSlideOver() {
  const trigger = screen.getByRole("button", { name: "Open details" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

function pressOutside() {
  const backdrop = document.querySelector('[data-slot="sheet-overlay"]') as Element
  fireEvent.pointerDown(backdrop)
  fireEvent.mouseDown(backdrop)
  fireEvent.click(backdrop)
}

describe("SlideOver", () => {
  it("opens from its trigger and closes on Escape with focus restored", async () => {
    render(
      <SlideOver title="Relay details" meta="REL-0420 / v3">
        <p>Endpoint / ingest-01</p>
      </SlideOver>
    )

    const trigger = openSlideOver()
    const dialog = await screen.findByRole("dialog", { name: "Relay details" })
    expect(dialog.textContent).toContain("REL-0420 / v3")
    expect(dialog.textContent).toContain("ingest-01")

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Relay details" })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press", async () => {
    render(
      <SlideOver title="Relay details">
        <p>Details</p>
      </SlideOver>
    )
    openSlideOver()
    await screen.findByRole("dialog", { name: "Relay details" })

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Relay details" })).toBeNull())
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <SlideOver open triggerLabel={null} title="Relay details" onOpenChange={onOpenChange}>
        Details
      </SlideOver>
    )

    const dialog = await screen.findByRole("dialog", { name: "Relay details" })
    const footerClose = dialog.querySelector('[data-slot="sheet-footer"] button')
    expect(footerClose).toBeTruthy()
    fireEvent.click(footerClose as Element)

    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  })

  it("keeps its state change inside the example", async () => {
    render(<Example />)
    openSlideOver()
    await screen.findByRole("dialog", { name: "Relay details" })

    fireEvent.click(screen.getByRole("switch", { name: "Live tail" }))
    expect(screen.getByText("Stream / Paused")).toBeTruthy()
  })

  it("animates with shipped eased keyframes, safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <SlideOver defaultOpen title="Relay details">
        Details
      </SlideOver>
    )

    const dialog = await screen.findByRole("dialog", { name: "Relay details" })
    expect(dialog.className).toContain("duration-[var(--duration-sheet-in)]")
    expect(dialog.className).toContain("data-ending-style:ease-[var(--ease-exit)]")
    expect(document.querySelector('[data-slot="sheet-overlay"]')?.className).toContain("data-open:s02-overlay-in")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("locks page scroll while open", async () => {
    render(
      <SlideOver title="Relay details">
        <p>Details</p>
      </SlideOver>
    )
    openSlideOver()
    await screen.findByRole("dialog", { name: "Relay details" })
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )
  })
})
