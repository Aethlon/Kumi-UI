import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import type { ComponentProps } from "react"
import { describe, expect, it, vi } from "vitest"

import { DrawerRight } from "./drawer-right"
import Example from "./examples/drawer-right"

const TITLE = "Relay inspector"

function renderRight({
  title = TITLE,
  meta = "REL-0420 / active",
  children,
  ...props
}: Partial<ComponentProps<typeof DrawerRight>> = {}) {
  render(
    <DrawerRight title={title} meta={meta} {...props}>
      {children ?? <p>Throttle / 62%</p>}
    </DrawerRight>
  )
  const trigger = screen.getByRole("button", { name: "Open details" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

describe("DrawerRight", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Open details" })).toBeTruthy()
  })

  it("opens from its trigger, traps focus and restores it on Escape", async () => {
    const trigger = renderRight()
    const dialog = await screen.findByRole("dialog", { name: TITLE })
    expect(dialog.textContent).toContain("REL-0420 / active")
    expect(dialog.textContent).toContain("Throttle / 62%")
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press against the backdrop", async () => {
    renderRight()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)

    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("calls onOpenChange when the close footer is pressed", async () => {
    const onOpenChange = vi.fn()
    render(
      <DrawerRight open triggerLabel={null} title={TITLE} onOpenChange={onOpenChange}>
        Details
      </DrawerRight>
    )

    await screen.findByRole("dialog", { name: TITLE })
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  })

  it("keeps its state change inside the example", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open details" }))
    await screen.findByRole("dialog", { name: TITLE })

    fireEvent.click(screen.getByRole("switch", { name: "Live updates" }))
    expect(screen.getByText("Stream / Paused")).toBeTruthy()
  })

  it("uses shipped eased motion and stays safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    renderRight()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]')
    expect(backdrop?.className).toContain("data-open:s02-overlay-in")
    expect(screen.getByRole("dialog", { name: TITLE }).className).toContain("duration-[var(--duration-sheet-in)]")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })
})
