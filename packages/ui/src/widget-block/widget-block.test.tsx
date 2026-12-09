import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WidgetBlock } from "./widget-block"
import { WidgetBlockExample } from "./examples/widget-block"

describe("WidgetBlock", () => {
  it("renders header, content, status badge, and footer meta slots", () => {
    const { container } = render(
      <WidgetBlock
        title="Signups"
        subtitle="Last 24 hours"
        icon={<span>W</span>}
        status="live"
        statusLabel="Live"
        meta="UPDATED 08:42"
      >
        Metric body
      </WidgetBlock>,
    )

    expect(screen.getByText("Signups")).toBeTruthy()
    expect(screen.getByText("Last 24 hours")).toBeTruthy()
    expect(screen.getByText("Metric body")).toBeTruthy()
    expect(screen.getByText("UPDATED 08:42")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="widget-block-icon"]'),
    ).toBeTruthy()
    expect(
      container.querySelector('[data-slot="widget-block-content"]'),
    ).toBeTruthy()
    expect(
      container.querySelector('[data-slot="widget-block-footer"]'),
    ).toBeTruthy()
    expect(
      container
        .querySelector('[data-slot="widget-block"]')
        ?.getAttribute("data-status"),
    ).toBe("live")
  })

  it("renders only the content slot when no header or meta props are given", () => {
    const { container } = render(<WidgetBlock>body only</WidgetBlock>)

    expect(screen.getByText("body only")).toBeTruthy()
    expect(container.querySelector('[data-slot="widget-block-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="widget-block-footer"]')).toBeNull()
    expect(screen.queryByRole("button", { name: /actions/i })).toBeNull()
  })

  it("applies compact and wide density variants", () => {
    const { container, rerender } = render(
      <WidgetBlock size="compact" title="Signups">
        body
      </WidgetBlock>,
    )
    const root = container.querySelector('[data-slot="widget-block"]')
    expect(root?.className).toContain("p-3")
    expect(root?.getAttribute("data-size")).toBe("compact")

    rerender(
      <WidgetBlock size="wide" title="Signups">
        body
      </WidgetBlock>,
    )
    expect(root?.className).toContain("sm:p-5")
    expect(root?.getAttribute("data-size")).toBe("wide")
  })

  it("fires action callbacks from the overflow menu", () => {
    const onSelect = vi.fn()
    const onAction = vi.fn()

    render(
      <WidgetBlock
        title="Signups"
        actions={[
          { id: "pause", label: "Pause updates", shortcut: "⌘P", onSelect },
          { id: "remove", label: "Remove", destructive: true },
        ]}
        onAction={onAction}
      >
        body
      </WidgetBlock>,
    )

    fireEvent.click(screen.getByRole("button", { name: "Signups actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /pause updates/i }))

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onAction).toHaveBeenCalledWith(
      "pause",
      expect.objectContaining({ id: "pause" }),
    )
  })

  it("disables the overflow trigger when disabled", () => {
    render(
      <WidgetBlock
        title="Signups"
        disabled
        actions={[{ id: "refresh", label: "Refresh now" }]}
      >
        body
      </WidgetBlock>,
    )

    expect(
      screen.getByRole("button", { name: "Signups actions" }).hasAttribute("disabled"),
    ).toBe(true)
  })

  it("example: density switch and menu action update the widget", () => {
    const { container } = render(<WidgetBlockExample />)
    const root = container.querySelector('[data-slot="widget-block"]')

    fireEvent.click(screen.getByRole("button", { name: "compact" }))
    expect(root?.getAttribute("data-size")).toBe("compact")
    expect(root?.className).toContain("p-3")

    fireEvent.click(screen.getByRole("button", { name: "wide" }))
    expect(root?.getAttribute("data-size")).toBe("wide")
    expect(screen.getByText(/LIVE · UPDATED 08:42/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Signups actions" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /pause updates/i }))
    expect(screen.getByText(/PAUSED · LAST 08:43/)).toBeTruthy()
    expect(root?.getAttribute("data-status")).toBe("warn")
  })
})
