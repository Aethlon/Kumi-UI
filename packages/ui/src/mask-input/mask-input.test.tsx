/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/mask-input"
import { MaskInput } from "./mask-input"

const Story = () => <Example />

afterEach(cleanup)

describe("mask-input", () => {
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

describe("MaskInput", () => {
  it("formats digits through the mask and reports the formatted value", () => {
    const onValueChange = vi.fn()
    render(
      <div>
        <label htmlFor="mask-field">Code</label>
        <MaskInput id="mask-field" mask="####-####" defaultValue="0138" onValueChange={onValueChange} />
      </div>,
    )
    const input = screen.getByLabelText("Code") as HTMLInputElement
    expect(input.value).toBe("0138-____")
    expect(input.className).toContain("pointer-coarse:min-h-11")
    fireEvent.change(input, { target: { value: "01384207" } })
    expect(onValueChange).toHaveBeenCalledWith("0138-4207")
    expect(input.getAttribute("data-slot")).toBe("mask-input")
  })

  it("forwards aria-invalid for the invalid ring state", () => {
    render(
      <div>
        <label htmlFor="mask-invalid">Code</label>
        <MaskInput id="mask-invalid" mask="####" aria-invalid={true} />
      </div>,
    )
    expect(screen.getByLabelText("Code").getAttribute("aria-invalid")).toBe("true")
  })
})
