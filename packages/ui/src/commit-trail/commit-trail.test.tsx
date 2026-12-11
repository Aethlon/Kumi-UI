/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CommitTrail } from "./commit-trail"
import Example from "./examples/commit-trail"

const Story = () => <Example />

describe("commit-trail", () => {
  it("marks the newest commit as latest on the rail", () => {
    const { container } = render(
      <CommitTrail
        commits={[
          { hash: "a013f42", message: "Add inline diff review", author: "jenit", time: "2h ago", tag: "feat", additions: 143, deletions: 37 },
          { hash: "9c2bd18", message: "Fix strike-through color", author: "marisol", time: "5h ago", tag: "fix" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="commit-trail"]')).toBeTruthy()
    expect(container.querySelector("[data-latest='true']")).toBeTruthy()
    expect(screen.getByText("feat")).toBeTruthy()
    expect(screen.getByText("+143")).toBeTruthy()
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
  })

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
