/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { Field } from "./field"
import { Input } from "../input/input"
import Example from "./examples/field"

afterEach(cleanup)

const Story = () => <Example />

describe("field", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("hands the living example over on first interaction", () => {
    const { container } = render(<Story />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell.getAttribute("data-autoplay")).toMatch(/^(on|static)$/)
    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("transitions data-state and reveals errors through a staged container", () => {
    const { container, rerender } = render(
      <Field label="Callsign" required hint="Available usually.">
        <Input placeholder="callsign" />
      </Field>,
    )
    const slot = container.querySelector('[data-slot="field"]')
    expect(slot?.getAttribute("data-state")).toBe("hint")
    expect(screen.getByText("(required)")).toBeTruthy()
    rerender(
      <Field label="Callsign" required error="Callsign is already registered.">
        <Input placeholder="callsign" />
      </Field>,
    )
    expect(slot?.getAttribute("data-state")).toBe("error")
    expect(container.querySelector('[data-slot="field-message"]')?.className).toContain("grid-rows-[1fr]")
    expect(screen.getByRole("alert").className).toContain("s02-pop-in")
    expect(screen.getByPlaceholderText("callsign").getAttribute("aria-invalid")).toBe("true")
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
