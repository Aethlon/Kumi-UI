import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Hint } from "./hint"
import { hintVariants } from "./hint.variants"
import Example from "./examples/hint"

describe("Hint", () => {
  it("renders a boxless muted paragraph", () => {
    const { container } = render(<Hint>Keep it short</Hint>)
    const root = container.querySelector('[data-slot="hint"]')
    expect(root?.tagName).toBe("P")
    expect(root?.className).toContain("text-muted-foreground")
    expect(root?.className).not.toContain("border")
    expect(screen.getByText("Keep it short")).toBeTruthy()
    expect(container.querySelector('[data-slot="hint-icon"]')).toBeNull()
  })

  it("renders an icon slot when given", () => {
    const { container } = render(
      <Hint icon={<span data-testid="glyph">i</span>}>With glyph</Hint>,
    )
    expect(container.querySelector('[data-slot="hint-icon"]')).toBeTruthy()
    expect(screen.getByText("With glyph")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(hintVariants({})).toContain("text-muted-foreground")
    expect(hintVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("HintExample", () => {
  it("toggles icon and tone", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Icon off" }))
    expect(screen.getByText(/Icon on - tone/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Muted tone" }))
    expect(screen.getByText(/tone plain/)).toBeTruthy()
  })
})
