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

  it("panel variant keeps the hairline border", () => {
    expect(agentActionsVariants({ variant: "panel" })).toContain("border-border/35")
    expect(agentActionsVariants({ orientation: "stacked" })).toContain("flex-col")
  })

  it("example pause toggles the label to Resume", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(screen.getByRole("button", { name: /Resume/ })).toBeTruthy()
    expect(screen.getByText(/LAST ACTION \/ PAUSE/)).toBeTruthy()
  })
})
