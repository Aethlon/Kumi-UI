import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FormSection } from "./form-section"
import Example from "./examples/form-section"

describe("FormSection", () => {
  it("renders title, description and children", () => {
    render(
      <FormSection title="Work details" description="Shown on invoices.">
        <p>Fields here</p>
      </FormSection>,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Work details" })).toBeTruthy()
    expect(screen.getByText("Shown on invoices.")).toBeTruthy()
    expect(screen.getByText("Fields here")).toBeTruthy()
  })

  it("renders meta content and omits the header when no header props are given", () => {
    const { rerender, container } = render(<FormSection>Body only</FormSection>)
    expect(container.querySelector("h2")).toBeNull()
    rerender(<FormSection title="Titled" meta={<span>2 of 3 done</span>}>Body</FormSection>)
    expect(screen.getByText("2 of 3 done")).toBeTruthy()
  })

  it("collapses and reopens with a staged grid-rows reveal when collapsible", () => {
    const onOpenChange = vi.fn()
    const { container } = render(
      <FormSection title="Work details" collapsible onOpenChange={onOpenChange}>
        <p>Fields here</p>
      </FormSection>,
    )
    const toggle = screen.getByRole("button", { name: "Work details" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.className).toContain("active:scale-[0.98]")
    const region = container.querySelector('[data-slot="form-section-region"]') as HTMLElement
    expect(region.getAttribute("data-open")).toBe("true")
    expect(region.className).toContain("grid-rows-[1fr]")
    expect(region.className).toContain("ease-[var(--ease-smooth)]")

    fireEvent.click(toggle)
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(region.getAttribute("data-closed")).toBe("true")
    expect(region.className).toContain("grid-rows-[0fr]")
    expect(region.className).toContain("opacity-0")
    expect(region.hasAttribute("inert")).toBe(true)

    fireEvent.click(toggle)
    expect(onOpenChange).toHaveBeenLastCalledWith(true)
    expect(region.getAttribute("data-open")).toBe("true")
  })

  it("honours a controlled open state and stays plain (no toggle) by default", () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <FormSection title="Work details" collapsible open={false} onOpenChange={onOpenChange}>
        Body
      </FormSection>,
    )
    expect(screen.getByRole("button", { name: "Work details" }).getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(screen.getByRole("button", { name: "Work details" }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    // Controlled: still closed until the parent rerenders it open.
    expect(screen.getByRole("button", { name: "Work details" }).getAttribute("aria-expanded")).toBe("false")

    rerender(<FormSection title="Plain">Body</FormSection>)
    expect(screen.queryByRole("button", { name: "Plain" })).toBeNull()
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("exposes a data-slot and quiet variant", () => {
    const { container } = render(<FormSection variant="quiet">Quiet</FormSection>)
    const slot = container.querySelector('[data-slot="form-section"]')
    expect(slot?.tagName).toBe("SECTION")
    expect(slot?.className).not.toContain("border-border")
  })
})
