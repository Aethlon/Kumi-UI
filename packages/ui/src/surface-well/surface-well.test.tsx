import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SurfaceWell } from "./surface-well"
import Example from "./examples/surface-well"

describe("SurfaceWell", () => {
  it("renders the example well with label, meta and footer", () => {
    const { container } = render(<Example />)
    const well = container.querySelector('[data-slot="surface-well"]')
    expect(well?.getAttribute("data-variant")).toBe("default")
    expect(well?.getAttribute("data-active")).toBe("true")
    expect(screen.getByText("Relay group")).toBeTruthy()
    expect(screen.getByText("INLET 02")).toBeTruthy()
  })

  it("switches the tonal variant from the example controls", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Accent" }))
    const well = container.querySelector('[data-slot="surface-well"]')
    expect(well?.getAttribute("data-variant")).toBe("accent")
    expect(screen.getByText("Tone / accent")).toBeTruthy()
  })

  it("passes clicks from children through", () => {
    const onClick = vi.fn()
    render(
      <SurfaceWell label="Well" meta="M1">
        <button type="button" onClick={onClick}>
          Inside
        </button>
      </SurfaceWell>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Inside" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("tweens the active state and stages its header", () => {
    const { container } = render(<SurfaceWell active label="Well" />)
    const well = container.querySelector('[data-slot="surface-well"]') as HTMLElement
    expect(well.className).toContain("ring-brand/25")
    expect(well.className).toContain("transition-[background-color,border-color,box-shadow]")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Deep" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
