import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FormSection } from "./form-section"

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

  it("exposes a data-slot and quiet variant", () => {
    const { container } = render(<FormSection variant="quiet">Quiet</FormSection>)
    const slot = container.querySelector('[data-slot="form-section"]')
    expect(slot?.tagName).toBe("SECTION")
    expect(slot?.className).not.toContain("border-border")
  })
})
