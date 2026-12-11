/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MemorySearch } from "./memory-search"
import Example from "./examples/memory-search"

const MEMORIES = [
  { id: "1", text: "Operator prefers matte surfaces.", type: "semantic" as const, source: "PREFERENCES", updated: "2D AGO" },
  { id: "2", text: "RELAY-0420 restarts on Tuesdays.", type: "procedural" as const, source: "OPS", updated: "1W AGO" },
]

const Story = () => <Example />

describe("memory-search", () => {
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

describe("MemorySearch interactions", () => {
  it("filters memories as the query changes and updates the count", () => {
    render(<MemorySearch memories={MEMORIES} />)
    expect(screen.getByText(/2 MEMORIES/i)).toBeTruthy()
    fireEvent.change(screen.getByPlaceholderText(/Search memory/i), {
      target: { value: "matte" },
    })
    expect(screen.getByText(/1 MEMORY/i)).toBeTruthy()
    expect(screen.getByText(/Operator prefers matte surfaces/i)).toBeTruthy()
    expect(screen.queryByText(/RELAY-0420 restarts/i)).toBeNull()
  })

  it("honours a controlled query", () => {
    const { container } = render(<MemorySearch memories={MEMORIES} query="RELAY" />)
    expect(screen.getByText(/1 MEMORY/i)).toBeTruthy()
    expect(
      container.querySelector('[data-slot="memory-search"]')?.getAttribute("data-query"),
    ).toBe("RELAY")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/QUERY: MATTE/i)).toBeTruthy()
  })
})
