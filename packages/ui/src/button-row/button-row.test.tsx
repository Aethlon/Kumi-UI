import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ButtonRow } from "./button-row"
import { buttonRowVariants } from "./button-row.variants"
import Example from "./examples/button-row"

describe("ButtonRow", () => {
  it("aligns children and forwards clicks to child buttons", () => {
    const onSave = vi.fn()
    const { container } = render(
      <ButtonRow align="between">
        <button type="button">Cancel</button>
        <button type="button" onClick={onSave}>
          Save
        </button>
      </ButtonRow>,
    )
    const root = container.querySelector('[data-slot="button-row"]')
    expect(root?.className).toContain("justify-between")
    expect(root?.className).toContain("flex-wrap")
    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onSave).toHaveBeenCalledTimes(1)
  })

  it("adds a hairline rule in the bordered variant", () => {
    const bordered = render(
      <ButtonRow variant="bordered">
        <button type="button">Go</button>
      </ButtonRow>,
    )
    expect(
      bordered.container.querySelector('[data-slot="button-row"]')?.className,
    ).toContain("border-border/35")
  })

  it("exposes token-only variants", () => {
    expect(buttonRowVariants({ align: "center" })).toContain("justify-center")
    expect(buttonRowVariants({ gap: "lg" })).toContain("gap-3")
    expect(buttonRowVariants({ wrap: false })).toContain("flex-nowrap")
  })
})

describe("ButtonRowExample", () => {
  it("switches alignment, toggles the rule and counts saves", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "between" }))
    expect(screen.getByText(/Align between/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Save draft" }))
    expect(screen.getByText(/saved 1x/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Rule off/ }))
    expect(screen.getByRole("button", { name: /Rule on/ })).toBeTruthy()
  })
})
