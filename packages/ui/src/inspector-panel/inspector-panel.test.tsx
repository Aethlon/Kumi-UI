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
})
