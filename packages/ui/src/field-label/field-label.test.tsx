import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FieldLabel } from "./field-label"

describe("FieldLabel", () => {
  it("associates with its control via htmlFor", () => {
    render(
      <div>
        <FieldLabel htmlFor="fl-email">Email</FieldLabel>
        <input id="fl-email" />
      </div>,
    )
    expect(screen.getByLabelText(/email/i)).toBeTruthy()
  })

  it("renders a required mark without an optional suffix", () => {
    render(
      <FieldLabel htmlFor="fl-name" required optional>
        Name
      </FieldLabel>,
    )
    expect(screen.getByText("(required)")).toBeTruthy()
    expect(screen.queryByText("(optional)")).toBeNull()
  })

  it("renders an optional suffix when not required", () => {
    render(
      <FieldLabel htmlFor="fl-nick" optional>
        Nickname
      </FieldLabel>,
    )
    expect(screen.getByText("(optional)")).toBeTruthy()
  })

  it("exposes required/optional/plain state attributes", () => {
    const { rerender, container } = render(
      <FieldLabel htmlFor="fl-state" required>
        Name
      </FieldLabel>,
    )
    const slot = container.querySelector('[data-slot="field-label"]')
    expect(slot?.getAttribute("data-state")).toBe("required")
    expect(slot?.getAttribute("data-required")).toBe("true")
    rerender(
      <FieldLabel htmlFor="fl-state" optional>
        Name
      </FieldLabel>,
    )
    expect(slot?.getAttribute("data-state")).toBe("optional")
    expect(slot?.getAttribute("data-optional")).toBe("true")
    rerender(<FieldLabel htmlFor="fl-state">Name</FieldLabel>)
    expect(slot?.getAttribute("data-state")).toBe("plain")
  })

  it("exposes a data-slot and size variant", () => {
    const { container } = render(
      <FieldLabel htmlFor="fl-x" size="sm">
        Code
      </FieldLabel>,
    )
    const slot = container.querySelector('[data-slot="field-label"]')
    expect(slot).toBeTruthy()
    expect(slot?.className).toContain("text-xs")
  })
})
