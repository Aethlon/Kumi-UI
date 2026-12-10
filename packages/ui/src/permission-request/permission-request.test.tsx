/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PermissionRequest } from "./permission-request"
import Example from "./examples/permission-request"

const Story = () => <Example />

describe("permission-request", () => {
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

  it("stages the prompt/decision swap, moves focus, and restores it on revoke", () => {
    const onDecision = vi.fn()
    const { container } = render(
      <PermissionRequest tool="write_file" description="Edit settings" onDecision={onDecision} />,
    )
    const root = container.querySelector('[data-slot="permission-request"]')
    const rows = () => container.querySelectorAll('[data-slot="permission-request"] > div')

    fireEvent.click(screen.getByRole("button", { name: "Deny" }))
    expect(onDecision).toHaveBeenCalledWith("denied")
    expect(root?.getAttribute("data-decision")).toBe("denied")
    expect(rows()[0]?.className).toContain("[grid-template-rows:0fr]")
    expect(rows()[0]?.className).toContain("motion-reduce:transition-none")
    expect(rows()[1]?.className).toContain("[grid-template-rows:1fr]")
    expect(rows()[1]?.getAttribute("aria-live")).toBe("polite")
    expect(screen.getByText("Denied write_file")).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Revoke" }))

    fireEvent.click(screen.getByRole("button", { name: "Revoke" }))
    expect(root?.hasAttribute("data-decision")).toBe(false)
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Deny" }))
  })
})
