import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { defaultIconPack, IconProvider, type IconPack } from "@kumi/icons"

import { StatBand, StatBandItem } from "./stat-band"
import Example from "./examples/stat-band"

function CustomArrowUpRightGlyph() {
  return <span data-testid="custom-arrow-up-right-icon" />
}

const customPack: IconPack = {
  id: "stat-band-test",
  name: "Stat Band Test Pack",
  icons: { ...defaultIconPack.icons, "arrow-up-right": CustomArrowUpRightGlyph },
}

describe("StatBand", () => {
  it("renders the example stats with values and trend badges", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="stat-band-item"]')).toHaveLength(3)
    expect(screen.getByText("99.98")).toBeTruthy()
    expect(screen.getByText("+0.4%")).toBeTruthy()
    expect(screen.getByText("-3MS")).toBeTruthy()
    expect(screen.getByText("Routes healthy")).toBeTruthy()
    expect(screen.getByText("SELECTED / Routes healthy")).toBeTruthy()
  })

  it("selects a stat on click and toggles the cells surface", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Median latency/ }))
    expect(screen.getByText("SELECTED / Median latency")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Cell tiles" }))
    const band = container.querySelector('[data-slot="stat-band"]')
    expect(band?.className).toContain("bg-background")
  })

  it("renders a declarative StatBandItem with a trend", () => {
    render(<StatBandItem label="Uptime" value="99.9" suffix="%" delta="+1%" trend="up" />)
    expect(screen.getByText("Uptime")).toBeTruthy()
    expect(screen.getByText("+1%")).toBeTruthy()
  })

  it("resolves the trend glyph through the active icon pack", () => {
    render(
      <IconProvider pack={customPack}>
        <StatBandItem label="Uptime" value="99.9" suffix="%" delta="+1%" trend="up" />
      </IconProvider>,
    )
    expect(screen.getByTestId("custom-arrow-up-right-icon")).toBeTruthy()
  })

  it("renders definition terms for accessible stat names", () => {
    const { container } = render(
      <StatBand stats={[{ label: "Relays", value: "12" }]} />,
    )
    expect(container.querySelector("dt")?.textContent).toBe("Relays")
    expect(container.querySelector("dd")?.textContent).toContain("12")
  })

  it("stages cells once on mount and prints the trend direction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("dl")?.className).toContain("s02-list-in")
    expect(screen.getByText("trend up")).toBeTruthy()
    const active = container.querySelector('[data-slot="stat-band-item"][data-active="true"]')
    expect(active?.className).toContain("ring-brand/60")
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Cell tiles" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
