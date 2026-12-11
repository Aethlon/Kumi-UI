import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OptionSelectorCard } from "./option-selector-card"
import Example from "./examples/option-selector-card"

const OPTIONS = [
  { value: "careful", title: "Careful", description: "Ask before every tool call" },
  { value: "balanced", title: "Balanced", description: "Ask before writes, run reads freely" },
  { value: "hands-off", title: "Hands-off", description: "Run everything, report afterwards" },
]

describe("OptionSelectorCard", () => {
  it("selects an option and reports it", () => {
    const onValueChange = vi.fn()
    render(<OptionSelectorCard options={OPTIONS} defaultValue="balanced" onValueChange={onValueChange} />)

    const handsOff = screen.getByRole("radio", { name: /Hands-off/ })
    expect(handsOff.getAttribute("aria-checked")).toBe("false")
    expect(handsOff.className).toContain("min-h-11")
    expect(handsOff.className).toContain("active:scale-[0.99]")

    fireEvent.click(handsOff)

    expect(onValueChange).toHaveBeenCalledWith("hands-off")
    expect(handsOff.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("radio", { name: /Balanced/ }).getAttribute("aria-checked")).toBe("false")
  })

  it("hands the example over on a pick", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("radio", { name: /Careful/ }))
    expect(screen.getByRole("radio", { name: /Careful/ }).getAttribute("aria-checked")).toBe("true")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(container.querySelector('[data-slot="option-selector-card"]')).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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
