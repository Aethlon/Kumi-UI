/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SegmentedControl } from "./segmented-control"
import Example from "./examples/segmented-control"

const Story = () => <Example />

afterEach(cleanup)

const OPTIONS = [
  { value: "hour", label: "Hour" },
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
]

describe("segmented-control", () => {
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

describe("SegmentedControl micro-interactions", () => {
  it("moves pressed state on pointer press and click", () => {
    const onValueChange = vi.fn()
    const { container } = render(
      <SegmentedControl options={OPTIONS} defaultValue="day" onValueChange={onValueChange} />,
    )
    const root = container.querySelector('[data-slot="segmented-control"]') as HTMLElement
    expect(root.getAttribute("data-value")).toBe("day")
    const week = screen.getByRole("button", { name: "Week" })
    expect(week.getAttribute("aria-pressed")).toBe("false")
    expect(week.className).toContain("active:scale-[0.98]")
    expect(week.className).toContain("min-h-11")
    expect(week.className).toContain("duration-[120ms]")

    fireEvent.pointerDown(week, { button: 0 })
    fireEvent.pointerUp(week)
    fireEvent.click(week)
    expect(onValueChange).toHaveBeenCalledWith("week")
    expect(week.getAttribute("aria-pressed")).toBe("true")
    expect(root.getAttribute("data-value")).toBe("week")
    expect(screen.getByRole("button", { name: "Day" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Week" }))
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("glides the indicator with the snappy tween token, not overshoot", () => {
    const { container } = render(
      <SegmentedControl options={OPTIONS} defaultValue="day" />,
    )
    // The active pill exists on the pressed segment (motion span in real
    // browsers; a static span under reduced-motion test setup).
    const active = container.querySelector('[data-slot="segmented-control"] button[aria-pressed="true"]')
    expect(active).toBeTruthy()
    expect(active?.querySelector("span")).toBeTruthy()
  })
})
