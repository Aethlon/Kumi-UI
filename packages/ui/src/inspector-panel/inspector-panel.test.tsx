import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InspectorPanel } from "./inspector-panel"
import { inspectorPanelVariants } from "./inspector-panel.variants"
import Example from "./examples/inspector-panel"

const SECTIONS = [
  { id: "props", title: "Properties", rows: [{ id: "region", label: "Region", value: "EU West" }] },
  { id: "tele", title: "Telemetry", defaultOpen: false, rows: [{ id: "lat", label: "Latency", value: "38 ms" }] },
]

describe("InspectorPanel", () => {
  it("collapses and expands sections with aria-expanded", () => {
    render(<InspectorPanel title="Relay 0420" sections={SECTIONS} />)
    const propsBtn = screen.getByRole("button", { name: "Properties" })
    expect(propsBtn.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("EU West")).toBeTruthy()
    expect(screen.queryByText("38 ms")).toBeNull()
    fireEvent.click(propsBtn)
    expect(propsBtn.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText("EU West")).toBeNull()
  })

  it("fires onClose and shows the empty label without sections", () => {
    const onClose = vi.fn()
    render(<InspectorPanel onClose={onClose} />)
    expect(screen.getByText("Nothing selected.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close inspector" }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("example can close and reopen the inspector", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Close inspector" }))
    fireEvent.click(screen.getByRole("button", { name: "Reopen inspector" }))
    expect(screen.getByText("EU West")).toBeTruthy()
    expect(inspectorPanelVariants({ variant: "panel" })).toContain("bg-popover")
  })

  it("wires aria-controls from each section trigger to its region", () => {
    render(<InspectorPanel title="Relay 0420" sections={SECTIONS} />)
    const trigger = screen.getByRole("button", { name: "Properties" })
    const region = document.getElementById(trigger.getAttribute("aria-controls") ?? "")
    expect(region).toBeTruthy()
    expect(region?.tagName).toBe("DL")
    expect(region?.getAttribute("aria-labelledby")).toBe(trigger.id)
  })

  it("closes on Escape when dismissible and ignores it otherwise", () => {
    const onClose = vi.fn()
    const { unmount } = render(<InspectorPanel title="Relay 0420" sections={SECTIONS} onClose={onClose} />)
    const trigger = screen.getByRole("button", { name: "Properties" })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: "Escape", code: "Escape" })
    expect(onClose).toHaveBeenCalledTimes(1)

    unmount()
    render(<InspectorPanel title="Relay 0420" sections={SECTIONS} />)
    fireEvent.keyDown(screen.getByRole("button", { name: "Properties" }), { key: "Escape", code: "Escape" })
    expect(screen.getByText("EU West")).toBeTruthy()
  })

  it("keeps 44px touch targets on mobile", () => {
    render(<InspectorPanel title="Relay 0420" sections={SECTIONS} onClose={() => {}} />)
    expect(screen.getByRole("button", { name: "Properties" }).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "Close inspector" }).className).toContain("max-sm:size-11")
  })
})
