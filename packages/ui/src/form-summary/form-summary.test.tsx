import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FormSummary } from "./form-summary"

describe("FormSummary", () => {
  it("renders nothing when there are no items", () => {
    const { container } = render(<FormSummary items={[]} />)
    expect(container.querySelector('[data-slot="form-summary"]')).toBeNull()
  })

  it("lists problems with a count-aware title", () => {
    render(
      <FormSummary
        items={[
          { label: "Email address", message: "needs an @", fieldId: "fs-email" },
          { label: "Password", message: "too short", fieldId: "fs-password" },
        ]}
      />,
    )
    expect(screen.getByRole("alert").textContent).toContain("There are 2 problems to fix")
    expect(screen.getByText(/needs an @/)).toBeTruthy()
    expect(screen.getAllByRole("button")).toHaveLength(2)
  })

  it("focuses the field and calls onItemSelect when an item is activated", () => {
    const onItemSelect = vi.fn()
    render(
      <div>
        <input id="fs-email" aria-label="Email address" />
        <FormSummary
          items={[{ label: "Email address", message: "needs an @", fieldId: "fs-email" }]}
          onItemSelect={onItemSelect}
        />
      </div>,
    )
    fireEvent.click(screen.getByRole("button", { name: /email address/i }))
    expect(document.activeElement?.id).toBe("fs-email")
    expect(onItemSelect).toHaveBeenCalledWith(
      expect.objectContaining({ label: "Email address", fieldId: "fs-email" }),
    )
  })

  it("uses a singular title for one problem", () => {
    render(<FormSummary items={[{ label: "Name", message: "is required" }]} />)
    expect(screen.getByText("There is 1 problem to fix")).toBeTruthy()
  })
})
