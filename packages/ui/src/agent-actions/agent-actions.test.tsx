import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentActions } from "./agent-actions"
import { agentActionsVariants } from "./agent-actions.variants"
import Example from "./examples/agent-actions"

describe("AgentActions", () => {
  it("renders the default toolbar with an accessible name", () => {
    render(<AgentActions />)
    expect(screen.getByRole("toolbar", { name: "Agent actions" })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Inspect/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Stop/ })).toBeTruthy()
  })

  it("reports the clicked action and respects disabled items", () => {
    const onAction = vi.fn()
    render(
      <AgentActions
        actions={[
          { id: "inspect", label: "Inspect" },
          { id: "stop", label: "Stop", disabled: true },
        ]}
        onAction={onAction}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Inspect/ }))
    expect(onAction).toHaveBeenCalledWith("inspect", expect.objectContaining({ label: "Inspect" }))
    expect((screen.getByRole("button", { name: /Stop/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("moves focus with arrow keys, Home and End (roving toolbar)", () => {
    render(<AgentActions />)
    const toolbar = screen.getByRole("toolbar")
    const buttons = screen.getAllByRole("button")
    buttons[0].focus()

    fireEvent.keyDown(toolbar, { key: "ArrowRight" })
    expect(buttons[1]).toHaveFocus()

    fireEvent.keyDown(toolbar, { key: "End" })
    expect(buttons[buttons.length - 1]).toHaveFocus()

    fireEvent.keyDown(toolbar, { key: "ArrowRight" })
    expect(buttons[0]).toHaveFocus()

    fireEvent.keyDown(toolbar, { key: "ArrowLeft" })
    expect(buttons[buttons.length - 1]).toHaveFocus()
  })

  it("uses vertical arrows when stacked and reports orientation", () => {
    render(<AgentActions orientation="stacked" />)
    const toolbar = screen.getByRole("toolbar")
    expect(toolbar.getAttribute("aria-orientation")).toBe("vertical")
    expect(toolbar.getAttribute("data-orientation")).toBe("vertical")
    const buttons = screen.getAllByRole("button")
    buttons[0].focus()
    fireEvent.keyDown(toolbar, { key: "ArrowDown" })
    expect(buttons[1]).toHaveFocus()
  })

  it("carries the staggered entrance and 44px touch-target classes", () => {
    render(<AgentActions />)
    const toolbar = screen.getByRole("toolbar")
    expect(toolbar.className).toContain("s02-list-in")
    expect(toolbar.className).toContain("[&_[data-slot=button]]:min-h-11")
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentActionsVariants({ variant: "panel" })).toContain("border-border/35")
    expect(agentActionsVariants({ orientation: "stacked" })).toContain("flex-col")
  })

  it("example pause toggles the label to Resume", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(screen.getByRole("button", { name: /Resume/ })).toBeTruthy()
    expect(screen.getByText(/LAST ACTION \/ PAUSE/)).toBeTruthy()
  })
})
