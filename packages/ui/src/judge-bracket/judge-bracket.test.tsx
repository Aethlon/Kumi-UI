/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { JudgeBracket } from "./judge-bracket"
import Example from "./examples/judge-bracket"

const MATCHES = [
  {
    id: "m1",
    round: "Semifinal 1",
    candidateA: { name: "Draft A", score: 9.2, excerpt: "Concise excerpt." },
    candidateB: { name: "Draft B", score: 7.8, excerpt: "Verbose excerpt." },
    winner: "A" as const,
    reason: "Draft A wins on safety.",
  },
  {
    id: "m2",
    round: "Semifinal 2",
    candidateA: { name: "Draft C", score: 8.6, excerpt: "Strict excerpt." },
    candidateB: { name: "Draft D", score: 8.1, excerpt: "Fallback excerpt." },
    winner: "B" as const,
    reason: "Draft D wins on coverage.",
  },
]

const Story = () => <Example />

describe("judge-bracket", () => {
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

describe("JudgeBracket interactions", () => {
  it("marks the winner beyond colour alone", () => {
    render(<JudgeBracket matches={MATCHES} />)
    expect(screen.getAllByText(/Winner:/).length).toBeGreaterThan(0)
    expect(screen.getByText("ADVANCES")).toBeTruthy()
  })

  it("selecting a match updates the detail panel and reports it", () => {
    const onSelectMatch = vi.fn()
    const { container } = render(<JudgeBracket matches={MATCHES} onSelectMatch={onSelectMatch} />)
    expect(screen.getByText("Draft A wins on safety.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Semifinal 2/i }))
    expect(onSelectMatch).toHaveBeenCalledWith(expect.objectContaining({ id: "m2" }))
    expect(screen.getByText("Draft D wins on coverage.")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="judge-bracket"]')?.getAttribute("data-selected-id"),
    ).toBe("m2")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/LAST CHANGE \/ M1/i)).toBeTruthy()
  })
})
