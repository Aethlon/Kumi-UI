import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Panel } from "./panel"

afterEach(cleanup)

describe("Panel", () => {
  it("renders header, meta, actions, body and footer slots", () => {
    const onPause = vi.fn()
    render(
      <Panel
        title="Relay RELAY-0420"
        description="Reporting every second."
        meta="REL-0420 / live"
        actions={
          <button type="button" onClick={onPause}>
            Pause
          </button>
        }
        footer={<span>Uptime / 99.2%</span>}
      >
        <p>Throughput is steady.</p>
      </Panel>
    )

    expect(screen.getByText("Relay RELAY-0420")).toBeTruthy()
    expect(screen.getByText("REL-0420 / live")).toBeTruthy()
    expect(screen.getByText("Throughput is steady.")).toBeTruthy()
    expect(screen.getByText("Uptime / 99.2%")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(onPause).toHaveBeenCalledTimes(1)
  })

  it("exposes data-slot and applies the muted tone", () => {
    const { container } = render(
      <Panel tone="muted" padding="sm">
        Body only
      </Panel>
    )

    const panel = container.querySelector('[data-slot="panel"]')
    expect(panel).toBeTruthy()
    expect(panel?.className).toContain("bg-muted/60")
    expect(panel?.className).toContain("p-3")
  })

  it("names the section from its title and stays responsive", () => {
    const { container } = render(
      <Panel title="Relay RELAY-0420" description="Live telemetry">
        Body
      </Panel>
    )

    const section = container.querySelector("section")
    const heading = screen.getByRole("heading", { name: "Relay RELAY-0420" })
    expect(section?.getAttribute("aria-labelledby")).toBe(heading.id)
    expect(document.getElementById(heading.id)).toBe(heading)
    expect(section?.className).toContain("min-w-0")
    expect(section?.className).toContain("max-w-full")
  })
})
