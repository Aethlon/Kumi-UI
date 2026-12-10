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
