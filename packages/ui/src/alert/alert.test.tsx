/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Alert, AlertDescription, AlertTitle } from "./alert"
import Example from "./examples/alert"

const Story = () => <Example />

describe("alert", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders a destructive alert with a staged entrance and printed status", () => {
    const { container } = render(
      <Alert variant="destructive">
        <AlertTitle>Relay offline</AlertTitle>
        <AlertDescription>Retry window closing.</AlertDescription>
      </Alert>,
    )
    const root = screen.getByRole("alert")
    expect(root.className).toContain("s02-dialog-in")
    expect(root.className).toContain("*:[svg]:text-destructive")
    expect(screen.getByText("Relay offline")).toBeTruthy()
    expect(container.querySelector('[data-slot="alert-title"]')).toBeTruthy()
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
