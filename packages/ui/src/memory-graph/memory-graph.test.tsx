/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MemoryGraph } from "./memory-graph"
import Example from "./examples/memory-graph"

const MEMORIES = [
  { label: "Matte surfaces", kind: "semantic", source: "settings", time: "2D AGO" },
  { label: "Repo layout", kind: "semantic", source: "index", time: "5H AGO" },
]
const TOOLS = [{ label: "Search", memory: "Repo layout", source: "workspace", time: "12M AGO" }]

const Story = () => <Example />

describe("memory-graph", () => {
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

describe("MemoryGraph interactions", () => {
  it("fills the detail card on node focus and marks the highlight", () => {
    const { container } = render(<MemoryGraph memories={MEMORIES} tools={TOOLS} />)
    fireEvent.focus(screen.getByRole("button", { name: /Memory Repo layout/i }))
    expect(screen.getByText("index")).toBeTruthy()
    const root = container.querySelector('[data-slot="memory-graph"]')
    expect(root?.getAttribute("data-highlighted-kind")).toBe("memory")
    expect(root?.getAttribute("data-highlighted-label")).toBe("Repo layout")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/HIGHLIGHTED: MEMORY · REPO LAYOUT/i)).toBeTruthy()
  })
})
