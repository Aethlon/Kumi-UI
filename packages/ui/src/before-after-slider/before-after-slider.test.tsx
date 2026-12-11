import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BeforeAfterSlider } from "./before-after-slider"
import Example from "./examples/before-after-slider"

const SRC = "https://picsum.photos/seed/kumi-before-after/640/360"

describe("before-after-slider", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="before-after-slider"]')).toBeTruthy()
    expect(screen.getByText("50%")).toBeTruthy()
  })

  it("moves to the after state from the example slider", () => {
    const { container } = render(<Example />)
    const input = container.querySelector<HTMLInputElement>('input[type="range"]')
    expect(input).toBeTruthy()
    fireEvent.change(input as HTMLInputElement, { target: { value: "100" } })
    expect(screen.getByText("100%")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="before-after-slider"]')?.getAttribute("data-value"),
    ).toBe("100")
  })

  it("exposes the split value on the root and a divider grip", () => {
    const { container } = render(
      <BeforeAfterSlider
        before={{ src: SRC, alt: "Before plate" }}
        after={{ src: SRC, alt: "After plate" }}
        defaultValue={30}
      />,
    )
    const root = container.querySelector('[data-slot="before-after-slider"]') as HTMLElement
    expect(root.getAttribute("data-value")).toBe("30")
    expect(container.querySelector('[data-slot="before-after-slider-divider"]')).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("clamps an out-of-range controlled value", () => {
    render(
      <BeforeAfterSlider
        before={{ src: SRC, alt: "Before plate" }}
        after={{ src: SRC, alt: "After plate" }}
        value={140}
      />,
    )
    expect(screen.getByText("100%")).toBeTruthy()
  })
})
