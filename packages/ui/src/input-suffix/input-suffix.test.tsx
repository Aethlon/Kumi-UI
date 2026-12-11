import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InputSuffix } from "./input-suffix"
import { inputSuffixControlVariants } from "./input-suffix.variants"

afterEach(cleanup)

describe("InputSuffix", () => {
  it("renders a labelled input with a text suffix", () => {
    render(<InputSuffix label="Body weight" suffix="kg" defaultValue="72.5" />)
    const input = screen.getByLabelText("Body weight") as HTMLInputElement
    expect(input.value).toBe("72.5")
    expect(screen.getByText("kg")).toBeTruthy()
    expect(document.querySelector('[data-slot="input-suffix"]')).toBeTruthy()
  })

  it("renders an action suffix and fires input changes", () => {
    const onChange = vi.fn()
    render(
      <InputSuffix
        label="Domain"
        defaultValue="aethlon"
        onChange={onChange}
        suffix={
          <button type="button" aria-label="Clear domain">
            Clear
          </button>
        }
      />
    )
    const input = screen.getByLabelText("Domain")
    fireEvent.change(input, { target: { value: "kumi" } })
    expect(onChange).toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Clear domain" })).toBeTruthy()
  })

  it("wires error text through aria-describedby and invalid state", () => {
    render(<InputSuffix label="Weight" suffix="kg" error="Enter a number" />)
    const input = screen.getByLabelText("Weight")
    expect(screen.getByRole("alert").textContent).toBe("Enter a number")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.getAttribute("aria-describedby")).toContain("-error")
  })

  it("size variants expose compact and large control heights", () => {
    expect(inputSuffixControlVariants({ size: "sm" })).toContain("min-h-9")
    expect(inputSuffixControlVariants({ size: "lg" })).toContain("min-h-11")
  })
})
describe("InputSuffix feedback reveal", () => {
  it("stages the error reveal open with a rose indicator and the printed message", () => {
    render(<InputSuffix label="Weight" suffix="kg" error="Enter a number" />)
    const feedback = document.querySelector('[data-slot="input-suffix-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:1fr]")
    expect(feedback?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(screen.getByRole("alert").textContent).toContain("Enter a number")
    expect(screen.getByText("kg").className).toContain("transition-colors")
  })

  it("keeps the feedback reveal closed without hint or error", () => {
    render(<InputSuffix label="Weight" suffix="kg" />)
    const feedback = document.querySelector('[data-slot="input-suffix-feedback"]')
    expect(feedback?.getAttribute("data-closed")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:0fr]")
    expect(screen.queryByRole("alert")).toBeNull()
  })
})
