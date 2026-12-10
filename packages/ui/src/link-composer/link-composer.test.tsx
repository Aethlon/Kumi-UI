import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LinkComposer } from "./link-composer"

describe("LinkComposer", () => {
  it("renders labelled link fields and draft", () => {
    render(<LinkComposer label="Add a link" />)
    expect(screen.getByText("Add a link")).toBeTruthy()
    expect(screen.getByLabelText("Link text")).toBeTruthy()
    expect(screen.getByLabelText("URL")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
  })

  it("shows an error when inserting without a URL", () => {
    render(<LinkComposer />)
    fireEvent.click(screen.getByRole("button", { name: /insert link/i }))
    expect(screen.getByRole("alert").textContent).toContain("Enter a URL")
  })

  it("inserts markdown for the entered text and URL", () => {
    const onValueChange = vi.fn()
    render(<LinkComposer onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Link text"), { target: { value: "Kumi" } })
    fireEvent.change(screen.getByLabelText("URL"), { target: { value: "https://example.com" } })
    fireEvent.click(screen.getByRole("button", { name: /insert link/i }))
    expect(onValueChange).toHaveBeenCalledWith("[Kumi](https://example.com) ")
  })

  it("applies the mailto prefix from the Email kind", () => {
    render(<LinkComposer />)
    fireEvent.click(screen.getByRole("button", { name: /email/i }))
    expect((screen.getByLabelText("URL") as HTMLInputElement).value).toBe("mailto:")
  })
})
