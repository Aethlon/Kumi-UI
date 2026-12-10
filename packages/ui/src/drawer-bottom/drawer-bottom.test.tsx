import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import type { ComponentProps } from "react"
import { describe, expect, it, vi } from "vitest"

import { DrawerBottom } from "./drawer-bottom"
import Example from "./examples/drawer-bottom"

const TITLE = "Relay actions"

function renderBottom({
  title = TITLE,
  meta = "REL-0420 / ready",
  children,
  ...props
}: Partial<ComponentProps<typeof DrawerBottom>> = {}) {
  render(
    <DrawerBottom title={title} meta={meta} {...props}>
      {children ?? <p>Pause reporting</p>}
    </DrawerBottom>
  )
  const trigger = screen.getByRole("button", { name: "Open actions" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

describe("DrawerBottom", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Open actions" })).toBeTruthy()
  })

  it("opens from its trigger, traps focus and restores it on Escape", async () => {
    const trigger = renderBottom()
    const dialog = await screen.findByRole("dialog", { name: TITLE })
    expect(dialog.textContent).toContain("REL-0420 / ready")
    expect(dialog.textContent).toContain("Pause reporting")
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press against the backdrop", async () => {
    renderBottom()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)

    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("calls onOpenChange from the close footer", async () => {
    const onOpenChange = vi.fn()
    render(
      <DrawerBottom open triggerLabel={null} title={TITLE} onOpenChange={onOpenChange}>
        Actions
      </DrawerBottom>
    )

    await screen.findByRole("dialog", { name: TITLE })
    fireEvent.click(screen.getByRole("button", { name: "Close" }))

    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
  })

  it("uses safe-area padding and shipped motion, safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    renderBottom()
    await screen.findByRole("dialog", { name: TITLE })

    const popup = await screen.findByRole("dialog", { name: TITLE })
    expect(popup.className).toContain("max-w-full")
    expect(popup.className).toContain("duration-[var(--duration-sheet-in)]")
    const footer = document.querySelector('[data-slot="drawer-footer"]')
    expect(footer?.className).toContain("pb-[max(1rem,env(safe-area-inset-bottom))]")
    const backdrop = document.querySelector('[data-slot="drawer-overlay"]')
    expect(backdrop?.className).toContain("data-open:s02-overlay-in")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("exposes a named grabber with a 44px drag strip and a 44px close target", async () => {
    renderBottom()
    await screen.findByRole("dialog", { name: TITLE })

    const grabber = screen.getByRole("separator", { name: "Drag to resize or dismiss" })
    expect(grabber.className).toContain("group-data-[swipe-axis=y]/drawer-popup:h-11")
    expect(grabber.className).toContain("group-data-[swipe-axis=y]/drawer-popup:mx-4")
    expect(grabber.className).toContain("group-data-[swipe-axis=y]/drawer-popup:after:h-1")
    expect(grabber.className).toContain("group-data-[swipe-axis=y]/drawer-popup:after:w-10")

    const close = screen.getByRole("button", { name: "Close" })
    expect(close.className).toContain("max-sm:min-h-11")
  })

  it("locks page scroll while open and releases it on close", async () => {
    renderBottom()
    await screen.findByRole("dialog", { name: TITLE })
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() =>
      expect(document.documentElement).not.toHaveAttribute("data-base-ui-scroll-locked")
    )
  })
})
