/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/tool-call"

const Story = () => <Example />

describe("tool-call", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("truncates the name as the only flexible cell; duration/status never shrink or wrap", () => {
    const { container } = render(<Story />)
    const pill = container.querySelector('[data-slot="tool-call"]')
    expect(pill).toBeTruthy()

    const name = pill?.querySelector('[data-slot="tool-call-name"]')
    expect(name).toHaveClass("min-w-0", "flex-1", "truncate")
    expect(name?.className).not.toContain("whitespace-nowrap")

    const duration = pill?.querySelector('[data-slot="tool-call-duration"]')
    expect(duration).toHaveClass("shrink-0", "whitespace-nowrap")

    const status = pill?.querySelector('[data-slot="tool-call-status"]')
    expect(status).toHaveClass("shrink-0", "whitespace-nowrap")
    // Below 420px the status drops under the name instead of squeezing.
    expect(status?.className).toContain("max-[420px]:basis-full")

    const trigger = pill?.querySelector("button")
    expect(trigger).toHaveClass("flex-nowrap")
    expect(trigger?.className).toContain("max-[420px]:flex-wrap")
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
