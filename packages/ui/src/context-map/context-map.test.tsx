/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/context-map"
import { ContextMap } from "./context-map"

const Story = () => <Example />

describe("context-map", () => {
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

describe("ContextMap", () => {
  const tiles = [
    { label: "Conversation", tokens: 52000, pct: 40 },
    { label: "Files", tokens: 34000, pct: 26 },
  ]

  it("compacts old turns once and reports freed tokens", () => {
    const onCompact = vi.fn()
    render(<ContextMap tiles={tiles} limit={180000} onCompact={onCompact} />)
    const button = screen.getByRole("button", { name: "Compact old conversation turns by 60 percent" })
    fireEvent.click(button)
    expect(onCompact).toHaveBeenCalledWith(31200)
    expect(screen.getByText(/FREED/)).toBeTruthy()
    expect(button.hasAttribute("disabled")).toBe(true)
  })

  it("shows an empty state with no tiles", () => {
    render(<ContextMap tiles={[]} />)
    expect(screen.getByText("Nothing in context to map yet.")).toBeTruthy()
  })
})
