import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HoverPanel } from "./hover-panel"
import { hoverPanelVariants } from "./hover-panel.variants"
import Example from "./examples/hover-panel"

describe("HoverPanel", () => {
  it("renders trigger and preview content when open by default", () => {
    const onAction = vi.fn()
    render(
      <HoverPanel defaultOpen triggerLabel="@maya" title="Maya Chen" description="Relay operator" actionLabel="Follow" onAction={onAction} meta={[{ label: "Role", value: "OPERATOR" }]}>
        <p>Preview body</p>
      </HoverPanel>,
    )
    expect(screen.getByRole("button", { name: "@maya" })).toBeTruthy()
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("OPERATOR")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Follow" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("panel variant carries the hairline chrome", () => {
    expect(hoverPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example renders its hover trigger", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "@maya" })).toBeTruthy()
    expect(screen.getByText("LAST ACTION / NONE")).toBeTruthy()
  })
})
