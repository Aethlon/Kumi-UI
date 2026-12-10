import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FormActions } from "./form-actions"

describe("FormActions", () => {
  it("renders status and actions with end alignment by default", () => {
    const onSave = vi.fn()
    const { container } = render(
      <FormActions status="2 fields remaining">
        <button type="button" onClick={onSave}>
          Save
        </button>
      </FormActions>,
    )
    expect(screen.getByText("2 fields remaining")).toBeTruthy()
    expect(container.querySelector('[data-slot="form-actions"]')?.className).toContain("justify-end")
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledTimes(1)
  })

  it("supports sticky and between variants", () => {
    const { container } = render(
      <FormActions variant="sticky" align="between">
        <span>actions</span>
      </FormActions>,
    )
    const slot = container.querySelector('[data-slot="form-actions"]')
    expect(slot?.className).toContain("sticky")
    expect(slot?.className).toContain("justify-between")
  })
})
