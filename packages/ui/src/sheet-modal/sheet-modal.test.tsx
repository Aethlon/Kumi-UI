import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SheetModal } from "./sheet-modal"

afterEach(cleanup)

describe("SheetModal", () => {
  it("opens from its trigger as a labelled bottom sheet", async () => {
    render(
      <SheetModal title="Share relay" meta="REL-0420 / link">
        <p>kumi.example/r/rel-0420</p>
      </SheetModal>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }))
    const dialog = await screen.findByRole("dialog", { name: "Share relay" })
    expect(dialog.getAttribute("aria-modal")).toBe("true")
    expect(dialog.textContent).toContain("REL-0420 / link")
    expect(dialog.textContent).toContain("rel-0420")
  })

  it("exposes a named grabber and a 44px close button", async () => {
    render(
      <SheetModal title="Share relay" open triggerLabel={null}>
        Body
      </SheetModal>
    )

    await screen.findByRole("dialog", { name: "Share relay" })
    expect(
      screen.getByRole("separator", { name: "Drag to resize sheet" })
    ).toBeTruthy()
    const close = screen.getAllByRole("button", { name: "Close" })[0]
    expect(close.className).toContain("size-11")
  })

  it("closes from the footer close action", async () => {
    const onOpenChange = vi.fn()
    render(
      <SheetModal
        open
        triggerLabel={null}
        title="Share relay"
        onOpenChange={onOpenChange}
      >
        Share
      </SheetModal>
    )

    const dialog = await screen.findByRole("dialog", { name: "Share relay" })
    const footerClose = dialog.querySelector('[data-slot="drawer-footer"] button')
    expect(footerClose).toBeTruthy()
    fireEvent.click(footerClose as Element)

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(false)
    })
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(
      <SheetModal title="Share relay">
        <p>Body</p>
      </SheetModal>
    )

    const trigger = screen.getByRole("button", { name: "Open sheet" })
    trigger.focus()
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Share relay" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Share relay" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("dismisses on scrim tap and locks page scroll while open", async () => {
    render(
      <SheetModal title="Share relay">
        <p>Body</p>
      </SheetModal>
    )

    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }))
    await screen.findByRole("dialog", { name: "Share relay" })

    await waitFor(() => {
      expect(document.documentElement.style.overflowY).toBe("hidden")
    })

    const overlay = document.querySelector('[data-slot="drawer-overlay"]')
    expect(overlay).toBeTruthy()
    fireEvent.pointerDown(overlay as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(overlay as Element)
    fireEvent.click(overlay as Element)

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Share relay" })).toBeNull()
    })
  })

  it("keeps content scrollable inside a full-width sheet at 390px", async () => {
    render(
      <SheetModal title="Share relay" open triggerLabel={null}>
        <div className="h-96">Tall body</div>
      </SheetModal>
    )

    await screen.findByRole("dialog", { name: "Share relay" })
    const body = document.querySelector('[data-slot="sheet-modal-body"]')

    expect(body?.className).toContain("overflow-y-auto")
    expect(body?.className).toContain("overscroll-contain")
    expect(body?.className).toContain("min-w-0")
    expect(
      document.querySelector('[data-slot="sheet-modal"]')?.className
    ).not.toContain("w-screen")
  })

  it("uses the sheet motion tier with no springs", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <SheetModal title="Motion" open triggerLabel={null}>
        Body
      </SheetModal>
    )

    const dialog = await screen.findByRole("dialog", { name: "Motion" })
    expect(dialog.className).toContain("duration-[var(--duration-sheet-in)]")
    expect(dialog.className).toContain("ease-[var(--ease-smooth)]")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })
})
