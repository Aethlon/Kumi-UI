/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffViewer } from "./diff-viewer"
import Example from "./examples/diff-viewer"

const Story = () => <Example />

describe("diff-viewer", () => {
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

  it("classifies rows, prints added/removed words, and scrolls code internally", () => {
    const { container } = render(
      <DiffViewer filename="src/a.ts" code={"@@ -1,2 +1,2 @@\n-old\n+new\n ctx"} />,
    )
    expect(container.querySelector('[data-kind="hunk"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="del"]')).toBeTruthy()
    expect(container.textContent).toContain("added")
    expect(container.textContent).toContain("removed")
    const pre = container.querySelector("pre")
    expect(pre?.className).toContain("overflow-x-auto")
    expect(pre?.className).toContain("overscroll-x-contain")
    expect(screen.getByText("new")).toBeTruthy()
  })
})
