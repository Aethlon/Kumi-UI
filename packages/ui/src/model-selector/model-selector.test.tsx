import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelSelector } from "./model-selector"
import Example from "./examples/model-selector"

const Story = () => <Example />

const MODELS = [
  { value: "alpha-1", label: "Alpha 1", provider: "Alpha" },
  { value: "beta-2", label: "Beta 2", provider: "Beta" },
]

describe("model-selector", () => {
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

  it("labels the trigger and honours the disabled state", () => {
    render(<ModelSelector models={MODELS} disabled />)
    const trigger = screen.getByLabelText("Model") as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
    expect(trigger.getAttribute("data-slot")).toBe("model-selector")
  })

  it("keeps the trigger usable when enabled", () => {
    render(<ModelSelector models={MODELS} placeholder="Pick a model" />)
    const trigger = screen.getByLabelText("Model") as HTMLButtonElement
    expect(trigger.disabled).toBe(false)
    expect(screen.getByText("Pick a model")).toBeTruthy()
  })
})
