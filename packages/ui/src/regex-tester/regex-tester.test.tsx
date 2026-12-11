/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RegexTester } from "./regex-tester"
import Example from "./examples/regex-tester"

const Story = () => <Example />

describe("regex-tester", () => {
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

describe('regex-tester interaction', () => {
  it('flag chips are 44px targets and toggling Global changes match count', () => {
    render(<RegexTester defaultPattern={"\\w+@\\w+\\.com"} defaultText="jane@example.com ops@grid.com" defaultFlags="g" />)
    const global = screen.getByRole('button', { name: /Global/ })
    expect(global.className).toContain('min-h-11')
    expect(global.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(/2 MATCHES/)).toBeTruthy()
    fireEvent.click(global)
    expect(global.getAttribute('aria-pressed')).toBe('false')
    expect(screen.getByText(/1 MATCH/)).toBeTruthy()
  })

  it('example renders a live match count', () => {
    render(<Example />)
    expect(screen.getByText(/2 MATCHES/)).toBeTruthy()
  })
})
