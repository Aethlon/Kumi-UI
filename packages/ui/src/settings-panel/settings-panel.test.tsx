import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SettingsPanel } from "./settings-panel"
import { settingsPanelVariants } from "./settings-panel.variants"
import Example from "./examples/settings-panel"

function Harness() {
  return (
    <div>
      <SettingsPanel />
      <button type="button">Outside target</button>
    </div>
  )
}

describe("SettingsPanel", () => {
  it("opens and toggles a switch row, reporting the change", () => {
    const onItemChange = vi.fn()
    render(<SettingsPanel onItemChange={onItemChange} items={[{ id: "alerts", label: "Email alerts", checked: true }]} />)
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))
    const sw = screen.getByRole("switch", { name: "Email alerts" })
    expect(sw.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(sw)
    expect(onItemChange).toHaveBeenCalledWith("alerts", false, expect.objectContaining({ id: "alerts" }))
    expect(screen.getByRole("switch", { name: "Email alerts" }).getAttribute("aria-checked")).toBe("false")
  })

  it("disabled rows stay disabled", () => {
    render(<SettingsPanel defaultOpen items={[{ id: "locked", label: "Locked row", checked: true, disabled: true }]} />)
    const sw = screen.getByRole("switch", { name: "Locked row" })
    expect(sw.getAttribute("data-disabled")).not.toBeNull()
    fireEvent.click(sw)
    expect(sw.getAttribute("aria-checked")).toBe("true")
    expect(settingsPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows a toggle", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))
    fireEvent.click(screen.getByRole("switch", { name: "Share telemetry" }))
    expect(screen.getByText("LAST CHANGE / TELEMETRY=ON")).toBeTruthy()
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Settings/ })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")

    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Settings" })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Settings" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))
    await screen.findByRole("dialog", { name: "Settings" })

    fireEvent.click(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Settings" })).toBeNull()
    })
  })

  it("does not steal focus on pointer open but focuses the first switch on keyboard open", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: /Settings/ })
    trigger.focus()

    fireEvent.pointerDown(trigger, { pointerType: "mouse" })
    fireEvent.click(trigger, { detail: 1 })
    await screen.findByRole("dialog", { name: "Settings" })
    expect(document.activeElement).toBe(trigger)

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Settings" })).toBeNull()
    })

    fireEvent.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
  })

  it("keeps eased-tween motion classes and stays usable under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))

    const dialog = await screen.findByRole("dialog", { name: "Settings" })
    expect(dialog.className).toContain("s02-menu-in")
    expect(dialog.className).toContain("s02-menu-out")
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("max-h-[var(--available-height)]")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Settings" })).toBeNull()
    })
  })
})
