import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FormattedInput } from "./formatted-input"
import Example from "./examples/formatted-input"

const formatSku = (raw: string) =>
  raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/(.{3})(?=.)/g, "$1-")

afterEach(cleanup)

describe("FormattedInput", () => {
  it("renders typed text through the formatter and parses it back", () => {
    const onValueChange = vi.fn()
    render(
      <FormattedInput
        label="SKU"
        format={formatSku}
        parse={(formatted) => formatted.replace(/-/g, "")}
        onValueChange={onValueChange}
      />
    )
    const input = screen.getByLabelText("SKU") as HTMLInputElement
    fireEvent.change(input, { target: { value: "ab cd12" } })
    expect(input.value).toBe("ABC-D12")
    expect(onValueChange).toHaveBeenCalledWith("ABC-D12", "ABCD12")
  })

  it("stages the hint/error reveal with grid-rows and marks the control invalid", () => {
    const { container, rerender } = render(
      <FormattedInput label="SKU" format={formatSku} hint="Grouped in threes" />,
    )
    const message = container.querySelector('[data-slot="formatted-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("grid-rows-[1fr]")
    expect(message.className).toContain("ease-[var(--ease-smooth)]")
    expect(message.className).toContain("motion-reduce:transition-none")
    const control = container.querySelector('[data-slot="formatted-input-control"]')
    expect(control?.className).toContain("min-h-11")
    expect(control?.className).toContain("focus-within:ring-3")

    rerender(<FormattedInput label="SKU" format={formatSku} hint="Grouped in threes" error="SKU is not recognised." />)
    expect(message.getAttribute("data-open")).toBe("true")
    expect(screen.getByRole("alert").textContent).toBe("SKU is not recognised.")
    expect(container.querySelector('[data-slot="formatted-input"]')?.getAttribute("data-invalid")).toBe("true")
    expect(control?.getAttribute("data-invalid")).toBe("true")

    rerender(<FormattedInput label="SKU" format={formatSku} />)
    expect(message.getAttribute("data-closed")).toBe("true")
    expect(message.className).toContain("grid-rows-[0fr]")
    expect(message.className).toContain("opacity-0")
  })

  it("is idempotent for already-formatted values and shows a suffix", () => {
    render(<FormattedInput label="SKU" format={formatSku} suffix="NEW" defaultValue="km42qx" />)
    const input = screen.getByLabelText("SKU") as HTMLInputElement
    expect(input.value).toBe("KM4-2QX")
    expect(screen.getByText("NEW")).toBeTruthy()
    fireEvent.change(input, { target: { value: "KM4-2QX" } })
    expect(input.value).toBe("KM4-2QX")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    const input = screen.getByLabelText("SKU") as HTMLInputElement
    fireEvent.change(input, { target: { value: "zz9" } })
    expect(input.value).toBe("ZZ9")
  })
})
