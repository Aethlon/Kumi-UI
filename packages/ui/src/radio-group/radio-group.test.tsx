/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RadioGroup, RadioGroupItem } from "./radio-group"
import Example from "./examples/radio-group"

const Story = () => <Example />

afterEach(cleanup)

describe("radio-group", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("RadioGroup micro-interactions", () => {
  it("checks on click with press scale, 44px hit area and 250ms indicator", () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup defaultValue="primary" onValueChange={onValueChange}>
        <RadioGroupItem value="primary" aria-label="Primary" />
        <RadioGroupItem value="mirror" aria-label="Mirror" />
      </RadioGroup>,
    )
    const mirror = screen.getByRole("radio", { name: "Mirror" })
    expect(mirror.className).toContain("hover:border-foreground/60")
    expect(mirror.className).toContain("focus-visible:bg-accent/60")
    expect(mirror.className).toContain("active:scale-[0.98]")
    expect(mirror.className).toContain("after:-inset-y-3.5")
    expect(mirror.className).toContain("duration-[120ms]")
    expect(mirror.getAttribute("aria-checked")).toBe("false")

    fireEvent.pointerDown(mirror, { button: 0 })
    fireEvent.pointerUp(mirror)
    fireEvent.click(mirror)
    expect(mirror.getAttribute("aria-checked")).toBe("true")

    const indicatorDot = mirror.querySelector("span.rounded-full") as HTMLElement | null
    expect(indicatorDot).toBeTruthy()
    expect(indicatorDot?.style.animationDuration).toBe("250ms")
    expect(screen.getByRole("radio", { name: "Primary" }).getAttribute("aria-checked")).toBe("false")
  })
})
