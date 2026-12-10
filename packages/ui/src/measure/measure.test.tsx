import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Measure } from "./measure"
import Example from "./examples/measure"

describe("Measure", () => {
  it("renders children inside the measured column", () => {
    const { container } = render(<Measure>narrow column</Measure>)
    const el = container.querySelector('[data-slot="measure"]') as HTMLElement
    expect(el).toBeTruthy()
    expect(el.className).toContain("max-w-[42rem]")
    expect(screen.getByText("narrow column")).toBeTruthy()
  })

  it("switches widths from the example toggles", () => {
    render(<Example />)
    expect(screen.getByText("42REM · 66CH")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "wide" }))
    expect(screen.getByText("52REM · 82CH")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "full" }))
    expect(screen.getByText("FULL WIDTH")).toBeTruthy()
  })

  it("centres with align=center", () => {
    const { container } = render(<Measure align="center">centred</Measure>)
    const el = container.querySelector('[data-slot="measure"]') as HTMLElement
    expect(el.className).toContain("mx-auto")
  })

  it("crossfades the copy and parks the living example under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
