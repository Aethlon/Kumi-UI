/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageArtifact } from "./image-artifact"
import Example from "./examples/image-artifact"

const Story = () => <Example />

describe("image-artifact", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders title, version and caption with a staged image swap", () => {
    const { container } = render(
      <ImageArtifact title="Relay topology" src="x.svg" alt="Relay diagram" caption="SEED 42" version="V2" />,
    )
    expect(container.querySelector('[data-slot="artifact"]')).toBeTruthy()
    expect(container.querySelector("img")?.getAttribute("alt")).toBe("Relay diagram")
    expect(container.querySelector(".s02-overlay-in")).toBeTruthy()
    expect(container.textContent).toContain("V2")
    expect(container.textContent).toContain("SEED 42")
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
