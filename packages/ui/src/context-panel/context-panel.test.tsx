import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ContextPanel } from "./context-panel"
import { contextPanelVariants } from "./context-panel.variants"
import Example from "./examples/context-panel"

describe("ContextPanel", () => {
  it("opens grouped shortcuts and fires row actions", () => {
    const onAction = vi.fn()
    render(<ContextPanel onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))
    expect(screen.getByText("NAVIGATE")).toBeTruthy()
    expect(screen.getAllByText("Ctrl").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: /Deploy/ }))
    expect(onAction).toHaveBeenCalledWith("deploy", expect.objectContaining({ label: "Deploy" }))
  })

  it("footer button asks for help and panel variant keeps hairline", () => {
    const onAction = vi.fn()
    render(<ContextPanel defaultOpen variant="panel" onAction={onAction} />)
    fireEvent.click(screen.getByRole("button", { name: "Open help centre" }))
    expect(onAction).toHaveBeenCalledWith("help")
    expect(contextPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows a shortcut row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Shortcuts/ }))
    fireEvent.click(screen.getByRole("button", { name: /Search relays/ }))
    expect(screen.getByText("LAST ACTION / SEARCH")).toBeTruthy()
  })
})
