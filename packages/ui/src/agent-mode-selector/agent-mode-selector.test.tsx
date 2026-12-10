/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentModeSelector } from "./agent-mode-selector"
import Example from "./examples/agent-mode-selector"

const Story = () => <Example />

describe("agent-mode-selector", () => {
  afterEach(cleanup)

  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("marks the active mode and moves aria-pressed on select", () => {
    const { container } = render(<AgentModeSelector defaultValue="ask" />)
    const root = container.querySelector('[data-slot="agent-mode-selector"]') as HTMLElement
    expect(root.getAttribute("data-active-mode")).toBe("ask")
    expect(screen.getByRole("button", { name: /Ask/ }).getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: /Plan/ }))
    expect(root.getAttribute("data-active-mode")).toBe("plan")
    expect(screen.getByRole("button", { name: /Plan/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Ask/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("keeps 44px touch targets and press polish on the mode buttons", () => {
    render(<AgentModeSelector />)
    const agent = screen.getByRole("button", { name: /Agent/ })
    expect(agent.className).toContain("min-h-11")
    expect(agent.className).toContain("active:scale-[0.98]")
    expect(agent.className).toContain("motion-reduce:transition-none")
  })
})
