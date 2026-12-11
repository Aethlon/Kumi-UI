/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RerankList } from "./rerank-list"
import Example from "./examples/rerank-list"

const Story = () => <Example />

const ITEMS = [
  { id: "a", text: "Most relevant chunk.", similarity: 0.44, relevance: 0.96 },
  { id: "b", text: "Second chunk.", similarity: 0.91, relevance: 0.62 },
  { id: "c", text: "Third chunk.", similarity: 0.66, relevance: 0.58 },
]

describe("rerank-list", () => {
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

  it("sorts by relevance, marks kept vs dropped and exposes meter values", () => {
    const { container } = render(<RerankList items={ITEMS} cutoff={2} />)
    expect(screen.getByText(/2 KEPT · 1 DROPPED/)).toBeTruthy()
    expect(screen.getByText("dropped")).toBeTruthy()
    const rows = container.querySelectorAll('[data-slot="rerank-list-item"]')
    expect(rows).toHaveLength(3)
    expect(rows[0]?.getAttribute("data-state")).toBe("kept")
    expect(rows[2]?.getAttribute("data-state")).toBe("dropped")
    expect(screen.getByRole("meter", { name: /Sim 0.44/ })).toBeTruthy()
    expect(screen.getByRole("meter", { name: /Rel 0.96/ })).toBeTruthy()
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/3 KEPT · 3 DROPPED/)).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
