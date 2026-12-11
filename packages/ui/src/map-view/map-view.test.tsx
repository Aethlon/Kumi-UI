import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MapView } from "./map-view"
import { mapViewVariants } from "./map-view.variants"
import Example from "./examples/map-view"

const PINS = [
  { id: "p1", label: "North gate", x: 22, y: 28, value: "12.4k", tone: "sky" as const },
  { id: "p2", label: "Harbor depot", x: 52, y: 46, value: "8.1k" },
]

describe("MapView", () => {
  it("renders positioned pins with labels and values", () => {
    const { container } = render(<MapView pins={PINS} />)
    expect(screen.getByText("North gate")).toBeTruthy()
    expect(screen.getByText("12.4k")).toBeTruthy()
    const pin = container.querySelectorAll('[data-slot="map-view-pin"]')[0]
    expect(pin?.getAttribute("style")).toContain("left: 22%")
  })

  it("reports pin selection", () => {
    const onSelect = vi.fn()
    render(<MapView pins={PINS} selectedId="p2" onSelect={onSelect} />)
    const pin = screen.getByRole("button", { name: /Harbor depot/ })
    expect(pin.getAttribute("aria-current")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /North gate/ }))
    expect(onSelect).toHaveBeenCalledWith("p1", expect.objectContaining({ label: "North gate" }))
  })

  it("hides labels when showLabels is false but keeps names", () => {
    render(<MapView pins={PINS} showLabels={false} onSelect={() => undefined} />)
    expect(screen.queryByText("North gate")).toBeNull()
    expect(screen.getByRole("button", { name: /North gate/ })).toBeTruthy()
  })

  it("renders the empty state", () => {
    render(<MapView />)
    expect(screen.getByText("No pins placed")).toBeTruthy()
  })

  it("exposes variants with the dotted surface", () => {
    expect(mapViewVariants({ variant: "quiet" })).toContain("radial-gradient")
    expect(mapViewVariants({ size: "lg" })).toContain("h-80")
  })

  it("example readout follows pin clicks", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/HARBOR DEPOT \/ X 52/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Ridge relay/ }))
    expect(screen.getByText(/RIDGE RELAY \/ X 76/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("gives pins a 44px touch target with a press state", () => {
    render(<MapView pins={PINS} onSelect={() => undefined} />)
    const pin = screen.getByRole("button", { name: /North gate/ })
    expect(pin.className).toContain("min-h-11")
    expect(pin.className).toContain("min-w-11")
  })
})
