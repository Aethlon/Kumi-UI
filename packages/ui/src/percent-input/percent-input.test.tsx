import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PercentInput } from "./percent-input"

afterEach(cleanup)

describe("PercentInput", () => {
  it("renders a labelled decimal percent input", () => {
    render(<PercentInput label="Discount" />)
    const input = screen.getByLabelText(/Discount/) as HTMLInputElement
    expect(input.inputMode).toBe("decimal")
    expect(input.className).toContain("font-dotmatrix")
  })

  it("formats on blur and commits percentage points", () => {
    const onValueChange = vi.fn()
    render(<PercentInput label="Discount" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Discount/) as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "42.5" } })
    fireEvent.blur(input)
    expect(onValueChange).toHaveBeenCalledWith(42.5)
    expect(input.value).toBe("42.5%")
  })

  it("marks a valid commit and stages the error reveal", () => {
    const { container } = render(<PercentInput label="Discount" />)
    const root = container.querySelector('[data-slot="percent-input"]') as HTMLElement
    const input = screen.getByLabelText(/Discount/) as HTMLInputElement
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "42.5" } })
    fireEvent.blur(input)
    expect(root.getAttribute("data-valid")).toBe("true")
    expect(root.getAttribute("data-invalid")).toBeNull()
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "140" } })
    fireEvent.blur(input)
    expect(root.getAttribute("data-invalid")).toBe("true")
    const reveal = [...container.querySelectorAll("div")].find((d) => d.className.includes("grid-rows-[1fr]"))
    expect(reveal).toBeTruthy()
  })

  it("validates the default 0-100 range after blur", () => {
    render(<PercentInput label="Discount" />)
    const input = screen.getByLabelText(/Discount/)
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: "140" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("between 0% and 100%")
  })
})
