import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Tip } from "./tip"
import { tipVariants } from "./tip.variants"
import Example from "./examples/tip"

describe("Tip", () => {
  it("renders the brand-tinted callout with title, body and action", () => {
    const { container } = render(
      <Tip title="Shortcut" action={<button type="button">Apply</button>}>
        Press cmd twice
      </Tip>,
    )
    const root = container.querySelector('[data-slot="tip"]')
    expect(root?.className).toContain("border-brand/35")
    expect(root?.className).toContain("bg-brand/10")
    expect(screen.getByText("Shortcut")).toBeTruthy()
    expect(screen.getByText("Press cmd twice")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Apply" })).toBeTruthy()
    expect(container.querySelector('[data-slot="tip-icon"]')).toBeTruthy()
  })

  it("dismisses and calls onDismiss", () => {
    const onDismiss = vi.fn()
    render(
      <Tip dismissible onDismiss={onDismiss}>
        Tip body
      </Tip>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss tip" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Tip body")).toBeNull()
  })

  it("exposes token-only variants", () => {
    expect(tipVariants({})).toContain("bg-brand/10")
    expect(tipVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("TipExample", () => {
  it("toggles the trailing action and switches variant", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(screen.getByText(/applied/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "outline" }))
    expect(screen.getByText(/Variant outline/)).toBeTruthy()
  })
})
