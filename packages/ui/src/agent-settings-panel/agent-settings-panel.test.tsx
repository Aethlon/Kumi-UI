import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentSettingsPanel } from "./agent-settings-panel"
import Example from "./examples/agent-settings-panel"

describe("agent-settings-panel", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("toggles tools with press feedback and a live count", () => {
    const { container } = render(<AgentSettingsPanel />)
    const shell = screen.getByRole("button", { name: "Shell" })
    expect(shell.getAttribute("aria-pressed")).toBe("false")
    expect(shell.className).toContain("active:scale-[0.97]")
    expect(shell.className).toContain("min-h-11")

    fireEvent.click(shell)
    expect(shell.getAttribute("aria-pressed")).toBe("true")
    expect(shell.getAttribute("data-selected")).toBe("true")
    expect(screen.getByText("3 tools")).toBeTruthy()
    expect(container.querySelector('[aria-live="polite"]')).toBeTruthy()
  })

  it("saves the current settings and reveals the saved state without snapping", () => {
    const onSave = vi.fn()
    const { container } = render(<AgentSettingsPanel defaultSettings={{ name: "Triage" }} onSave={onSave} />)
    const savedRegion = container.querySelector('[data-slot="agent-settings-panel-saved"]')
    expect(savedRegion?.getAttribute("data-state")).toBe("closed")
    expect(savedRegion?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(screen.getByRole("button", { name: "Save settings" }))
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Triage", tools: ["Web search", "File reads"] }),
    )
    expect(savedRegion?.getAttribute("data-state")).toBe("open")
    expect(savedRegion?.className).toContain("[grid-template-rows:1fr]")
    expect(screen.getByText("SETTINGS SAVED")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Browser" }))
    expect(savedRegion?.getAttribute("data-state")).toBe("closed")
  })
})
