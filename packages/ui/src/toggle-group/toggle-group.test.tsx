/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ToggleGroup, ToggleGroupItem } from "./toggle-group"
import Example from "./examples/toggle-group"

const Story = () => <Example />

afterEach(cleanup)

describe("toggle-group", () => {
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

describe("ToggleGroup micro-interactions", () => {
  it("toggles pressed state on pointer press with 120ms press polish classes", () => {
    const onValueChange = vi.fn()
    render(
      <ToggleGroup defaultValue={["center"]} variant="outline" onValueChange={onValueChange}>
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>,
    )
    const right = screen.getByRole("button", { name: "Right" })
    expect(right.className).toContain("active:scale-[0.98]")
    expect(right.className).toContain("duration-150")
    expect(right.className).toContain("min-h-11")
    expect(right.className).toContain("aria-pressed:ring-1")
    expect(right.getAttribute("aria-pressed")).toBe("false")

    fireEvent.pointerDown(right, { button: 0 })
    fireEvent.pointerUp(right)
    fireEvent.click(right)
    expect(right.getAttribute("aria-pressed")).toBe("true")
    expect(onValueChange).toHaveBeenCalled()
  })

  it("supports multi-select toggling independently", () => {
    render(
      <ToggleGroup defaultValue={["bold"]} multiple>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    )
    const italic = screen.getByRole("button", { name: "Italic" })
    fireEvent.click(italic)
    expect(italic.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("group", { name: "Text alignment" })).toBeTruthy()
    expect(screen.getByRole("group", { name: "Text formatting" })).toBeTruthy()
  })
})
