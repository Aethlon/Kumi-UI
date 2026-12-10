import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TemplatePicker } from "./template-picker"

describe("TemplatePicker", () => {
  it("renders templates as a radiogroup with a preview", () => {
    render(<TemplatePicker label="Pick a template" />)
    expect(screen.getByText("Pick a template")).toBeTruthy()
    expect(screen.getByRole("radiogroup", { name: "Pick a template" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: /release notes/i }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/preview · Release notes/i)).toBeTruthy()
  })

  it("selects another template and previews its body", () => {
    const onValueChange = vi.fn()
    render(<TemplatePicker onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: /welcome message/i }))
    expect(onValueChange).toHaveBeenCalledWith("welcome")
    expect(screen.getByText(/preview · Welcome message/i)).toBeTruthy()
    expect(screen.getByText(/Welcome aboard/)).toBeTruthy()
  })

  it("tweens selection with brand tile, press scale and a popping preview", () => {
    const { container } = render(<TemplatePicker />)
    const selected = screen.getByRole("radio", { name: /release notes/i })
    expect(selected.getAttribute("data-state")).toBe("selected")
    expect(selected.className).toContain("active:scale-[0.98]")
    expect(selected.className).toContain("min-h-11")
    expect(selected.className).toContain("duration-150")
    const tile = container.querySelector('[data-slot="template-picker-icon-tile"]')
    expect(tile?.className).toContain("text-brand")
    expect(container.querySelector('[data-slot="template-picker-preview"]')?.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="template-picker"]')?.getAttribute("data-selected-id")).toBe("release")
    fireEvent.click(screen.getByRole("radio", { name: /retro/i }))
    expect(screen.getByRole("radio", { name: /retro/i }).getAttribute("data-state")).toBe("selected")
    expect(screen.getByText(/preview · Retrospective/i)).toBeTruthy()
  })

  it("hands the selected template to onTemplateSelect", () => {
    const onTemplateSelect = vi.fn()
    render(<TemplatePicker onTemplateSelect={onTemplateSelect} />)
    fireEvent.click(screen.getByRole("radio", { name: /incident update/i }))
    fireEvent.click(screen.getByRole("button", { name: /use template/i }))
    expect(onTemplateSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "incident" }))
  })
})
