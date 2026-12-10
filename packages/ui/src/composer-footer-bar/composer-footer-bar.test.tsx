import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ComposerFooterBar } from "./composer-footer-bar"
import { composerFooterBarVariants } from "./composer-footer-bar.variants"

afterEach(cleanup)

describe("ComposerFooterBar", () => {
  it("renders the default keyboard hints", () => {
    render(<ComposerFooterBar />)
    expect(screen.getByText("send")).toBeTruthy()
    expect(screen.getByText("new line")).toBeTruthy()
  })

  it("renders a custom hint, counter, and actions", () => {
    render(
      <ComposerFooterBar hint="Draft saved" counter="12/280" actions={<button type="button">Clear</button>} />
    )
    expect(screen.getByText("Draft saved")).toBeTruthy()
    expect(screen.getByText("12/280")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Clear" })).toBeTruthy()
  })

  it("falls back to children for actions", () => {
    render(<ComposerFooterBar counter="1/9">extra</ComposerFooterBar>)
    expect(screen.getByText("extra")).toBeTruthy()
  })

  it("hides default hints when showKeyboardHints is false", () => {
    const { container } = render(<ComposerFooterBar showKeyboardHints={false} counter="0/9" />)
    expect(screen.queryByText("send")).toBeNull()
    expect(container.querySelector('[data-slot="composer-footer-bar"]')).toBeTruthy()
  })

  it("composerFooterBarVariants maps flush to a hairline top border", () => {
    expect(composerFooterBarVariants({ variant: "flush" })).toContain("border-t")
    expect(composerFooterBarVariants({ variant: "flush" })).toContain("border-border/35")
  })

  it("marks the counter slot with an eased color tween and safe-area flush padding", () => {
    const { container } = render(<ComposerFooterBar counter="42/280" />)
    const counter = container.querySelector('[data-slot="composer-footer-bar-counter"]')
    expect(counter?.textContent).toBe("42/280")
    expect(counter?.className).toContain("tabular-nums")
    expect(counter?.className).toContain("transition-colors")
    expect(composerFooterBarVariants({ variant: "flush" })).toContain("safe-area-inset-bottom")
    expect(composerFooterBarVariants({ variant: "default" })).toContain("motion-reduce:transition-none")
  })
})
