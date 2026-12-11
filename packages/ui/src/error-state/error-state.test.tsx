/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ErrorState } from "./error-state"
import Example from "./examples/error-state"

const Story = () => <Example />

describe("error-state", () => {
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

describe("ErrorState upgrade", () => {
  it("marks status, tints the icon with the rose indicator and fires retry", () => {
    const onRetry = vi.fn()
    const { container } = render(
      <ErrorState title="Telemetry unavailable" description="Stopped reporting." onRetry={onRetry} />,
    )
    const root = container.querySelector('[data-slot="error-state"]')
    expect(root?.getAttribute("data-status")).toBe("error")
    expect(root?.getAttribute("role")).toBe("alert")
    expect(container.querySelector(".bg-rx-rose\\/12")).toBeTruthy()
    const button = screen.getByRole("button", { name: "Try again" })
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
