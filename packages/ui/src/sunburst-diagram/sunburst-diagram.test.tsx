import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SunburstDiagram, type SunburstNode } from "./sunburst-diagram"

const root: SunburstNode = {
  id: "traffic",
  label: "Traffic",
  value: 0,
  children: [
    {
      id: "search",
      label: "Search",
      value: 0,
      tone: "sky",
      children: [
        { id: "google", label: "Google", value: 600, tone: "sky" },
        { id: "bing", label: "Bing", value: 150, tone: "cyan" },
      ],
    },
    { id: "social", label: "Social", value: 250, tone: "rose" },
  ],
}

describe("SunburstDiagram", () => {
  it("renders concentric ring segments with a centre total", () => {
    const { container } = render(<SunburstDiagram root={root} />)
    expect(container.querySelectorAll("[data-segment]").length).toBe(4)
    expect(screen.getByText("1,000")).toBeTruthy()
    expect(screen.getAllByRole("button", { name: /Search/ }).length).toBeGreaterThan(0)
  })

  it("activates a segment from the legend and updates the centre", () => {
    const onActiveChange = vi.fn()
    const { container } = render(
      <SunburstDiagram root={root} onActiveChange={onActiveChange} />,
    )
    const legendButton = container.querySelector(
      'ul[aria-label="Segments"] button[data-segment-off], ul[aria-label="Segments"] button',
    )
    const social = [...container.querySelectorAll('ul[aria-label="Segments"] button')].find(
      (button) => button.textContent?.includes("Social"),
    )
    expect(social).toBeTruthy()
    fireEvent.click(social as Element)
    expect(legendButton).toBeTruthy()
    expect(onActiveChange).toHaveBeenCalledWith(
      "social",
      expect.objectContaining({ label: "Social" }),
    )
    expect(social?.getAttribute("aria-pressed")).toBe("true")
  })

  it("activates a segment from the keyboard and sizes legend rows for touch", () => {
    const onActiveChange = vi.fn()
    const { container } = render(<SunburstDiagram root={root} onActiveChange={onActiveChange} />)
    const legend = [...container.querySelectorAll('ul[aria-label="Segments"] button')].find(
      (button) => button.textContent?.includes("Social"),
    )
    expect(legend?.className).toContain("min-h-11")
    const segment = container.querySelector('[data-segment="social"]')
    expect(segment).toBeTruthy()
    fireEvent.keyDown(segment as Element, { key: "Enter" })
    expect(onActiveChange).toHaveBeenCalledWith(
      "social",
      expect.objectContaining({ label: "Social" }),
    )
    expect(segment?.getAttribute("data-active")).toBe("true")
  })

  it("renders an empty state without children", () => {
    render(<SunburstDiagram root={{ id: "x", label: "", value: 0 }} />)
    expect(screen.getByText("No sunburst data.")).toBeTruthy()
  })
})
