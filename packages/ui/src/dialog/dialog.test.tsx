import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./dialog"

// The dialog only uses XIcon from the icons barrel; stub it so the test does
// not pull the whole Phosphor icon set into the transform graph.
vi.mock("@kumi/icons", () => ({
  XIcon: (props: Record<string, unknown>) => <svg aria-hidden="true" {...props} />,
}))

// --- jsdom stubs Base UI's focus/dismiss managers expect --------------------
// Mirrors tests/setup.ts so these tests also pass when run without the root
// setup file (e.g. with an ad-hoc vitest config).
beforeAll(() => {
  if (typeof window !== "undefined" && !window.matchMedia) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }),
    })
  }

  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  if (!("ResizeObserver" in globalThis)) {
    Object.defineProperty(globalThis, "ResizeObserver", { value: ResizeObserverStub })
  }

  if (typeof Element !== "undefined") {
    Element.prototype.scrollIntoView = vi.fn()
    if (!Element.prototype.hasPointerCapture) {
      Element.prototype.hasPointerCapture = vi.fn(() => false)
    }
    if (!Element.prototype.setPointerCapture) {
      Element.prototype.setPointerCapture = vi.fn()
    }
    if (!Element.prototype.releasePointerCapture) {
      Element.prototype.releasePointerCapture = vi.fn()
    }
  }
})

afterEach(cleanup)

function renderOpenDialog() {
  return render(
    <Dialog defaultOpen>
      <DialogContent>
        <DialogTitle>Account settings</DialogTitle>
        <DialogDescription>Manage your profile.</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

describe("Dialog", () => {
  it("renders an open dialog with its accessible name", async () => {
    renderOpenDialog()

    const dialog = await screen.findByRole("dialog", { name: "Account settings" })

    expect(dialog.getAttribute("role")).toBe("dialog")
    expect(dialog.textContent).toContain("Manage your profile.")
  })

  it("moves focus into the dialog when it opens", async () => {
    renderOpenDialog()

    const dialog = await screen.findByRole("dialog", { name: "Account settings" })

    await waitFor(() => {
      expect(document.activeElement).not.toBe(document.body)
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("closes when Escape is pressed", async () => {
    renderOpenDialog()

    await screen.findByRole("dialog", { name: "Account settings" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Account settings" })).toBeNull()
    })
  })
})
