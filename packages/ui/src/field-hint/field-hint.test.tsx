import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FieldHint } from "./field-hint"

describe("FieldHint", () => {
  it("renders hint text with its id for aria-describedby wiring", () => {
    render(
      <div>
        <input aria-describedby="fh-user-hint" />
        <FieldHint id="fh-user-hint">Letters only.</FieldHint>
      </div>,
    )
    const hint = screen.getByText("Letters only.")
    expect(hint.id).toBe("fh-user-hint")
    expect(hint.getAttribute("data-slot")).toBe("field-hint")
  })

  it("enters with a pop tween and a hint state", () => {
    const { container } = render(<FieldHint>Helpful note.</FieldHint>)
    const slot = container.querySelector('[data-slot="field-hint"]')
    expect(slot?.className).toContain("s02-pop-in")
    expect(slot?.getAttribute("data-state")).toBe("hint")
  })

  it("renders nothing when empty", () => {
    const { container } = render(<FieldHint>{null}</FieldHint>)
    expect(container.querySelector('[data-slot="field-hint"]')).toBeNull()
  })

  it("applies the quiet tone", () => {
    const { container } = render(<FieldHint tone="quiet">Quiet help</FieldHint>)
    expect(container.querySelector('[data-slot="field-hint"]')?.className).toContain(
      "text-muted-foreground/75",
    )
  })
})
