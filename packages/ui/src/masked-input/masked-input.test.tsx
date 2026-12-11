import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MaskedInput } from "./masked-input"

afterEach(cleanup)

describe("MaskedInput", () => {
  it("formats digits into the mask and reports the raw value", () => {
    const onValueChange = vi.fn()
    render(<MaskedInput label="Expiry" mask="##/##/####" onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Expiry") as HTMLInputElement
    expect(input.placeholder).toBe("__/__/____")
    fireEvent.change(input, { target: { value: "12312026" } })
    expect(input.value).toBe("12/31/2026")
    expect(onValueChange).toHaveBeenCalledWith("12/31/2026", "12312026")
  })

  it("distributes pasted text into the mask", () => {
    const onValueChange = vi.fn()
    render(<MaskedInput label="Phone" mask="(###) ###-####" onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Phone") as HTMLInputElement
    fireEvent.paste(input, { clipboardData: { getData: () => "4155550132" } })
    expect(onValueChange).toHaveBeenCalledWith("(415) 555-0132", "4155550132")
  })

  it("ignores characters that do not match the next mask slot", () => {
    render(<MaskedInput label="Code" mask="AA-##" />)
    const input = screen.getByLabelText("Code") as HTMLInputElement
    fireEvent.change(input, { target: { value: "a1b2" } })
    expect(input.value).toBe("ab-2")
  })
})
describe("MaskedInput feedback reveal", () => {
  it("stages the error reveal open and keeps it closed without a message", () => {
    const { rerender } = render(<MaskedInput label="Expiry" mask="##/##" error="Enter a date" />)
    const open = document.querySelector('[data-slot="masked-input-feedback"]')
    expect(open?.getAttribute("data-open")).toBe("true")
    expect(open?.className).toContain("[grid-template-rows:1fr]")
    rerender(<MaskedInput label="Expiry" mask="##/##" />)
    const closed = document.querySelector('[data-slot="masked-input-feedback"]')
    expect(closed?.getAttribute("data-closed")).toBe("true")
    expect(closed?.className).toContain("[grid-template-rows:0fr]")
  })

  it("gives the control a pointer-coarse 44px height in every size", async () => {
    const { maskedInputControlVariants } = await import("./masked-input.variants")
    expect(maskedInputControlVariants({ size: "sm" })).toContain("pointer-coarse:min-h-11")
    expect(maskedInputControlVariants({ size: "lg" })).toContain("pointer-coarse:min-h-11")
  })
})
