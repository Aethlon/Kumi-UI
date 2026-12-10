import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ComposerBar } from "./composer-bar"
import { composerBarVariants } from "./composer-bar.variants"

afterEach(cleanup)

describe("ComposerBar", () => {
  it("renders field, actions and footer slots", () => {
    render(
      <ComposerBar
        leadingActions={<span>Attach</span>}
        trailingActions={<span>Send</span>}
        footer={<span>Enter to send</span>}
      >
        <span>Field</span>
      </ComposerBar>
    )
    expect(screen.getByText("Field")).toBeTruthy()
    expect(screen.getByText("Attach")).toBeTruthy()
    expect(screen.getByText("Send")).toBeTruthy()
    expect(screen.getByText("Enter to send")).toBeTruthy()
  })

  it("exposes a data-slot and idle state by default", () => {
    const { container } = render(<ComposerBar>content</ComposerBar>)
    const root = container.querySelector('[data-slot="composer-bar"]')
    expect(root?.getAttribute("data-state")).toBe("idle")
  })

  it("marks streaming state and aria-busy", () => {
    const { container } = render(<ComposerBar streaming>content</ComposerBar>)
    const root = container.querySelector('[data-slot="composer-bar"]')
    expect(root?.getAttribute("data-state")).toBe("streaming")
    expect(root?.getAttribute("aria-busy")).toBe("true")
  })

  it("composerBarVariants maps flush to a top-hairline full-width bar", () => {
    const classes = composerBarVariants({ variant: "flush" })
    expect(classes).toContain("border-t")
    expect(classes).toContain("rounded-none")
    expect(classes).toContain("border-border/35")
  })
})
