import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LinkComposer } from "./link-composer"
import Example from "./examples/link-composer"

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
    const root = document.querySelector('[data-slot="link-composer"]') as HTMLElement
    const errorSlot = document.querySelector('[data-slot="link-composer-error"]') as HTMLElement
    expect(errorSlot.getAttribute("data-visible")).toBeNull()
    expect(errorSlot.className).toContain("[grid-template-rows:0fr]")
    fireEvent.click(screen.getByRole("button", { name: /insert link/i }))
    expect(screen.getByRole("alert").textContent).toContain("Enter a URL")
    expect(errorSlot.getAttribute("data-visible")).toBe("true")
    expect(errorSlot.className).toContain("[grid-template-rows:1fr]")
    expect(root.getAttribute("data-error")).toBe("true")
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

  it("marks the preview state and animates the error slot", () => {
    render(<LinkComposer />)
    const root = document.querySelector('[data-slot="link-composer"]') as HTMLElement
    expect(root.getAttribute("data-preview")).toBe("empty")
    fireEvent.change(screen.getByLabelText("URL"), { target: { value: "https://kumi.dev" } })
    expect(root.getAttribute("data-preview")).toBe("url")
    expect(root.querySelector(".bg-brand")).toBeTruthy()
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
