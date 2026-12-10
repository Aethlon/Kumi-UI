import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DetailPanel } from "./detail-panel"
import { detailPanelVariants } from "./detail-panel.variants"
import Example from "./examples/detail-panel"

describe("DetailPanel", () => {
  it("renders fields, status, and fires copy and primary actions", () => {
    const onCopy = vi.fn()
    const onPrimary = vi.fn()
    render(
      <DetailPanel
        title="Relay 0420"
        status="Healthy"
        fields={[{ id: "uptime", label: "Uptime", value: "99.98%" }]}
        primaryActionLabel="Restart"
        onCopy={onCopy}
        onPrimary={onPrimary}
      />,
    )
    expect(screen.getByText("99.98%")).toBeTruthy()
    expect(screen.getByText("Healthy")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy Uptime" }))
    expect(onCopy).toHaveBeenCalledWith("99.98%", expect.objectContaining({ id: "uptime" }))
    fireEvent.click(screen.getByRole("button", { name: "Restart" }))
    expect(onPrimary).toHaveBeenCalledTimes(1)
  })

  it("shows the empty label when there are no fields", () => {
    render(<DetailPanel title="Empty relay" fields={[]} variant="quiet" />)
    expect(screen.getByText("No details recorded.")).toBeTruthy()
    expect(detailPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example readout follows copy", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Copy Endpoint" }))
    expect(screen.getByText(/LAST ACTION \/ COPIED/)).toBeTruthy()
  })

  it("keeps 44px touch targets on mobile and focusable actions", () => {
    render(
      <DetailPanel
        title="Relay 0420"
        fields={[{ id: "uptime", label: "Uptime", value: "99.98%" }]}
        primaryActionLabel="Restart"
        onCopy={() => {}}
      />,
    )
    const copy = screen.getByRole("button", { name: "Copy Uptime" })
    const primary = screen.getByRole("button", { name: "Restart" })
    expect(copy.className).toContain("max-sm:size-11")
    expect(primary.className).toContain("max-sm:h-11")
    copy.focus()
    expect(document.activeElement).toBe(copy)
  })
})
