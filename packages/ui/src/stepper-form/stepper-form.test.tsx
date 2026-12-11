/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepperForm } from "./stepper-form"
import Example from "./examples/stepper-form"

const Story = () => <Example />

describe("stepper-form", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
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

describe("StepperForm interaction state", () => {
  it("advances steps, marks progress, and completes with a printed summary", () => {
    const onComplete = vi.fn()
    const { container } = render(<StepperForm onComplete={onComplete} />)
    const root = container.querySelector('[data-slot="stepper-form"]') as HTMLElement
    expect(root.getAttribute("data-step")).toBe("0")
    expect(screen.getByText("STEP 1 OF 3")).toBeTruthy()

    fireEvent.change(screen.getByPlaceholderText(/aethlon-ops/i), {
      target: { value: "aethlon-ops" },
    })
    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(root.getAttribute("data-step")).toBe("1")
    expect(screen.getByText("STEP 2 OF 3")).toBeTruthy()
    const progress = container.querySelector('[data-slot="stepper-form-progress"]') as HTMLElement
    expect(progress.className).toContain("bg-brand")
    expect(progress.className).toContain("duration-300")

    const haiku = screen.getByRole("button", { name: /haiku/i })
    expect(haiku.className).toContain("min-h-11")
    expect(haiku.className).toContain("active:scale-[0.98]")
    expect(haiku.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(haiku)
    expect(haiku.getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(root.getAttribute("data-step")).toBe("2")
    expect(screen.getByText(/Workspace: aethlon-ops/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /finish/i }))
    expect(root.getAttribute("data-step")).toBe("3")
    expect(onComplete).toHaveBeenCalledWith({
      workspace: "aethlon-ops",
      model: "Kumi-4.5 Haiku",
    })
    expect(screen.getByText("Workspace provisioned")).toBeTruthy()
  })

  it("blocks the first step without a workspace name", () => {
    render(<StepperForm />)
    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(screen.getByText("Workspace name is required.")).toBeTruthy()
  })
})
