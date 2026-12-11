/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/context-compaction"
import { ContextCompaction } from "./context-compaction"

const Story = () => <Example />

describe("context-compaction", () => {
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

describe("ContextCompaction", () => {
  const segments = [
    { label: "System", tokens: 8000 },
    { label: "Conversation", tokens: 68000 },
    { label: "Older turns", tokens: 34000 },
  ]

  it("folds compactable segments and reports freed tokens", () => {
    const onCompact = vi.fn()
    render(<ContextCompaction segments={segments} limit={200000} compactableLabels={["Conversation", "Older turns"]} onCompact={onCompact} />)
    const button = screen.getByRole("button", { name: "Compact older context into a summary" })
    expect(button.hasAttribute("disabled")).toBe(false)
    fireEvent.click(button)
    expect(onCompact).toHaveBeenCalledTimes(1)
    expect(screen.getByText(/FREED/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Compact older context into a summary" }).hasAttribute("disabled")).toBe(true)
    expect(screen.getByText("Compacted")).toBeTruthy()
  })

  it("summarises usage for assistive tech", () => {
    const { container } = render(<ContextCompaction segments={segments} limit={200000} />)
    const bar = container.querySelector('[role="img"]')
    expect(bar?.getAttribute("aria-label")).toContain("55%")
  })
})
