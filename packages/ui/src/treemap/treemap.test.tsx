/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Treemap } from "./treemap"
import Example from "./examples/treemap"

const Story = () => <Example />

describe("treemap", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("staggers tiles in once and prints every tile value for assistive tech", () => {
    const { container } = render(
      <Treemap
        title="Context by source"
        items={[
          { label: "Files", value: 25600 },
          { label: "Tools", value: 9500 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="treemap"]')).toBeTruthy()
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector(".sr-only")?.textContent).toContain("Files: 25,600 (73%)")
  })

  it("renders an empty state with no data", () => {
    const { container } = render(<Treemap items={[]} />)
    expect(container.textContent).toContain("No data to chart yet.")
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
