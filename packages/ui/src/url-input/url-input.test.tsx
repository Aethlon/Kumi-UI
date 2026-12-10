import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UrlInput } from "./url-input"

describe("UrlInput", () => {
  it("renders a labelled url input", () => {
    render(<UrlInput label="Website" />)
    const input = screen.getByLabelText(/Website/) as HTMLInputElement
    expect(input.type).toBe("url")
    expect(input.inputMode).toBe("url")
  })

  it("rejects a bare domain without a protocol after blur", () => {
    render(<UrlInput label="Website" />)
    const input = screen.getByLabelText(/Website/)
    fireEvent.change(input, { target: { value: "example.com" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("full URL")
  })

  it("accepts a full https URL and reports keystrokes", () => {
    const onValueChange = vi.fn()
    render(<UrlInput label="Website" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Website/)
    fireEvent.change(input, { target: { value: "https://example.com/docs" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("https://example.com/docs")
  })
})
