/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Empty, EmptyAction, EmptyDescription, EmptyHeader, EmptyTitle } from "./empty"
import Example from "./examples/empty"

const Story = () => <Example />

describe("empty", () => {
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

describe("Empty upgrade", () => {
  it("gives the action a 44px target and calls onClick", () => {
    const onClick = vi.fn()
    render(
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No telemetry yet</EmptyTitle>
        </EmptyHeader>
        <EmptyDescription>Runs will appear here.</EmptyDescription>
        <EmptyAction onClick={onClick}>Configure source</EmptyAction>
      </Empty>,
    )
    const button = screen.getByRole("button", { name: "Configure source" })
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalled()
  })
})
