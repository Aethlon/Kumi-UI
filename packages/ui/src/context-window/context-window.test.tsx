/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/context-window"
import { ContextWindow } from "./context-window"

const Story = () => <Example />

describe("context-window", () => {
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
})

describe("ContextWindow", () => {
  const segments = [
    { id: "system", label: "System", tokens: 8000 },
    { id: "conversation", label: "Conversation", tokens: 68000 },
    { id: "tools", label: "Tools", tokens: 36000 },
  ]

  it("isolates a segment from the legend with aria-pressed", () => {
    render(<ContextWindow segments={segments} total={200000} />)
    const files = screen.getByRole("button", { name: /Conversation: 68K tokens/ })
    expect(files.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(files)
    expect(files.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(files)
    expect(files.getAttribute("aria-pressed")).toBe("false")
  })

  it("compacts the conversation segment once", () => {
    const onCompact = vi.fn()
    render(<ContextWindow segments={segments} total={200000} onCompact={onCompact} />)
    const button = screen.getByRole("button", { name: "Compact Conversation by 60%" })
    fireEvent.click(button)
    expect(onCompact).toHaveBeenCalledWith("conversation")
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(screen.getByText("Compacted")).toBeTruthy()
  })

  it("keeps legend targets at least 44px tall", () => {
    render(<ContextWindow segments={segments} total={200000} />)
    expect(screen.getByRole("button", { name: /System: 8K tokens/ }).className).toContain("min-h-11")
  })
})
