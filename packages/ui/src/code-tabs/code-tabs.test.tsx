import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeTabs } from "./code-tabs"
import Example from "./examples/code-tabs"

const FILES = [
  { id: "theme", label: "theme.ts", language: "TypeScript", dirty: true },
  { id: "motion", label: "motion.ts", language: "TypeScript" },
  { id: "draft", label: "draft.md", disabled: true },
]

describe("CodeTabs", () => {
  it("renders file tabs with the active tab selected and a dirty dot", () => {
    const { container } = render(<CodeTabs files={FILES} defaultValue="theme" />)
    expect(container.querySelector('[data-slot="code-tabs"]')).toBeTruthy()
    const active = screen.getByRole("tab", { name: /theme\.ts, TypeScript, modified/ })
    expect(active.getAttribute("aria-selected")).toBe("true")
    expect(active.getAttribute("data-dirty")).toBeTruthy()
    expect(active.className).toContain("min-h-11")
    expect(screen.getByRole("tab", { name: /motion\.ts/ }).getAttribute("aria-selected")).toBe("false")
  })

  it("activates a tab on click and reports the change", () => {
    const onValueChange = vi.fn()
    render(<CodeTabs files={FILES} defaultValue="theme" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("tab", { name: /motion\.ts/ }))
    expect(onValueChange).toHaveBeenCalledWith("motion")
  })

  it("moves selection and focus with ArrowRight, skipping disabled tabs", () => {
    const onValueChange = vi.fn()
    render(<CodeTabs files={FILES} defaultValue="theme" onValueChange={onValueChange} />)
    const themeTab = screen.getByRole("tab", { name: /theme\.ts/ })
    fireEvent.keyDown(themeTab, { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith("motion")
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: /motion\.ts/ }))
  })

  it("closes a file without selecting it", () => {
    const onClose = vi.fn()
    const onValueChange = vi.fn()
    render(<CodeTabs files={FILES} defaultValue="theme" onClose={onClose} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Close motion.ts" }))
    expect(onClose).toHaveBeenCalledWith("motion")
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("renders an empty state when no files are open", () => {
    render(<CodeTabs files={[]} />)
    expect(screen.getByText("No files open.")).toBeTruthy()
  })


  it("close button is always visible with a 44px touch target", () => {
    const onClose = vi.fn()
    render(<CodeTabs files={FILES} defaultValue="theme" onClose={onClose} />)
    const close = screen.getByRole("button", { name: "Close theme.ts" })
    expect(close.className).toContain("min-h-11")
    expect(close.className).not.toContain("opacity-70")
    fireEvent.click(close)
    expect(onClose).toHaveBeenCalledWith("theme")
  })

  it("renders the living example at its initial tab", () => {
    render(<Example />)
    expect(screen.getByRole("tab", { name: /theme\.ts/ }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("export const radius = 8")).toBeTruthy()
  })
})
