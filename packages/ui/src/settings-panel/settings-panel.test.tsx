import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SettingsPanel } from "./settings-panel"
import { settingsPanelVariants } from "./settings-panel.variants"
import Example from "./examples/settings-panel"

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
})
