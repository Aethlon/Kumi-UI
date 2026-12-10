import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FrameBody } from "./frame-body"
import { frameBodyVariants } from "./frame-body.variants"
import Example from "./examples/frame-body"

describe("FrameBody", () => {
  it("renders children in the frame-body slot", () => {
    const { container } = render(<FrameBody>body copy</FrameBody>)

    expect(screen.getByText("body copy")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-body"]')).toBeTruthy()
  })

  it("marks scroll mode with data-scroll and the overflow utility", () => {
    const { container } = render(<FrameBody scroll>scrolling copy</FrameBody>)
    const root = container.querySelector('[data-slot="frame-body"]')

    expect(root?.getAttribute("data-scroll")).toBe("true")
    expect(root?.className).toContain("overflow-y-auto")
  })

  it("exposes token-only variant maps", () => {
    expect(frameBodyVariants({ density: "flush" })).toContain("p-0")
    expect(frameBodyVariants({ density: "compact" })).toContain("p-3")
    expect(frameBodyVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("FrameBodyExample", () => {
  it("toggles scroll and density from the option buttons", () => {
    const { container } = render(<Example />)

    expect(screen.getByText(/Scroll on/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Scroll" }))

    expect(screen.getByText(/Scroll off/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Compact" }))
    const readout = container.querySelector('[aria-live="polite"]')
    expect(readout?.textContent).toContain("Scroll off")
    expect(readout?.textContent).toContain("Compact")
  })
})
