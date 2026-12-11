import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SettingsView } from "./settings-view"
import { settingsViewVariants } from "./settings-view.variants"
import Example from "./examples/settings-view"

const SECTIONS = [
  {
    id: "general",
    title: "General",
    rows: [
      { id: "alerts", label: "Alerts", checked: true },
      { id: "locked", label: "Locked row", checked: false, disabled: true },
      { id: "region", label: "Region", value: "US-EAST-1" },
    ],
  },
]

describe("SettingsView", () => {
  it("renders sections, value badges and toggles switch rows", () => {
    const onRowChange = vi.fn()
    render(<SettingsView sections={SECTIONS} onRowChange={onRowChange} />)
    expect(screen.getByRole("heading", { name: "General" })).toBeTruthy()
    expect(screen.getByText("US-EAST-1")).toBeTruthy()
    expect(screen.getByText("1/2 ON")).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "Alerts" }))
    expect(onRowChange).toHaveBeenCalledWith("general", expect.objectContaining({ id: "alerts" }), false)
    expect(screen.getByText("0/2 ON")).toBeTruthy()
  })

  it("disabled rows stay disabled and variants apply", () => {
    render(<SettingsView sections={SECTIONS} />)
    const sw = screen.getByRole("switch", { name: "Locked row" })
    expect(sw.getAttribute("data-disabled")).not.toBeNull()
    fireEvent.click(sw)
    expect(sw.getAttribute("aria-checked")).toBe("false")
    expect(settingsViewVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("empty sections show a fallback", () => {
    render(<SettingsView sections={[]} />)
    expect(screen.getByText("No settings sections.")).toBeTruthy()
  })

  it("example readout follows a toggle", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "Preview environments" }))
    expect(screen.getByText("LAST CHANGE / PREVIEWS=OFF")).toBeTruthy()
  })

  it("exposes the on-count as state and gives rows a 44px eased hover target", () => {
    const { container } = render(<SettingsView sections={SECTIONS} />)
    const root = container.querySelector('[data-slot="settings-view"]')
    expect(root?.getAttribute("data-on-count")).toBe("1")
    const alerts = screen.getByRole("switch", { name: "Alerts" })
    const row = alerts.closest("div")
    expect(row?.className).toContain("min-h-11")
    expect(row?.className).toContain("duration-150")
    expect(row?.className).toContain("ease-[var(--ease-snappy)]")
    fireEvent.click(alerts)
    expect(root?.getAttribute("data-on-count")).toBe("0")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
