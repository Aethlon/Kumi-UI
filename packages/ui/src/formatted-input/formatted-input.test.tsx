import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FormattedInput } from "./formatted-input"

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

  it("is idempotent for already-formatted values and shows a suffix", () => {
    render(<FormattedInput label="SKU" format={formatSku} suffix="NEW" defaultValue="km42qx" />)
    const input = screen.getByLabelText("SKU") as HTMLInputElement
    expect(input.value).toBe("KM4-2QX")
    expect(screen.getByText("NEW")).toBeTruthy()
    fireEvent.change(input, { target: { value: "KM4-2QX" } })
    expect(input.value).toBe("KM4-2QX")
  })
})
