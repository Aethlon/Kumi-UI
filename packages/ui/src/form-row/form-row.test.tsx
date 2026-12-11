import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FormRow } from "./form-row"

describe("FormRow", () => {
  it("renders its field children in a two-column grid by default", () => {
    const { container } = render(
      <FormRow>
        <span>First</span>
        <span>Last</span>
      </FormRow>,
    )
    expect(screen.getByText("First")).toBeTruthy()
    const slot = container.querySelector('[data-slot="form-row"]')
    expect(slot?.className).toContain("sm:grid-cols-2")
    expect(slot?.getAttribute("data-columns")).toBe("two")
  })

  it("applies the three-column preset", () => {
    const { container } = render(
      <FormRow columns="three">
        <span>A</span>
      </FormRow>,
    )
    const slot = container.querySelector('[data-slot="form-row"]')
    expect(slot?.className).toContain("lg:grid-cols-3")
    expect(slot?.getAttribute("data-columns")).toBe("three")
  })

  it("keeps every child shrinkable so long content cannot overflow at 390px", () => {
    const { container } = render(<FormRow>cell</FormRow>)
    const slot = container.querySelector('[data-slot="form-row"]')
    expect(slot?.className).toContain("[&>*]:min-w-0")
  })

  it("merges a custom className after the variants", () => {
    const { container } = render(<FormRow className="mt-2">x</FormRow>)
    expect(container.querySelector('[data-slot="form-row"]')?.className).toContain("mt-2")
  })
})
