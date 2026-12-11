/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ResponseSwitcher } from "./response-switcher"
import Example from "./examples/response-switcher"

const Story = () => <Example />

describe("response-switcher", () => {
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

describe("ResponseSwitcher", () => {
  it("renders the printed counter in a labelled group and disables the ends", () => {
    const onIndexChange = vi.fn()
    const { container } = render(
      <ResponseSwitcher count={3} index={0} onIndexChange={onIndexChange} />
    )
    const group = container.querySelector('[data-slot="response-switcher"]') as HTMLElement
    expect(group.getAttribute("role")).toBe("group")
    expect(group.getAttribute("aria-label")).toBe("Response 1 of 3")
    expect(group.getAttribute("data-index")).toBe("0")
    expect(screen.getByText("1 / 3")).toBeTruthy()
    expect(screen.getByRole("button", { name: /previous response/i }).hasAttribute("disabled")).toBe(
      true
    )
    expect(screen.getByRole("button", { name: /next response/i }).hasAttribute("disabled")).toBe(
      false
    )
  })

  it("moves forward and back with clamping", () => {
    const onIndexChange = vi.fn()
    const { rerender } = render(
      <ResponseSwitcher count={3} index={1} onIndexChange={onIndexChange} />
    )
    fireEvent.click(screen.getByRole("button", { name: /next response/i }))
    expect(onIndexChange).toHaveBeenCalledWith(2)
    fireEvent.click(screen.getByRole("button", { name: /previous response/i }))
    expect(onIndexChange).toHaveBeenCalledWith(0)
    rerender(<ResponseSwitcher count={3} index={2} onIndexChange={onIndexChange} />)
    expect(screen.getByRole("button", { name: /next response/i }).hasAttribute("disabled")).toBe(
      true
    )
  })

  it("renders nothing for a single response", () => {
    const { container } = render(
      <ResponseSwitcher count={1} index={0} onIndexChange={() => undefined} />
    )
    expect(container.querySelector('[data-slot="response-switcher"]')).toBeNull()
  })

  it("chevrons are 44px touch targets with press scale and a keyed count pop", () => {
    const { container } = render(
      <ResponseSwitcher count={3} index={1} onIndexChange={() => undefined} />
    )
    const next = screen.getByRole("button", { name: /next response/i })
    expect(next.className).toContain("min-h-11")
    expect(next.className).toContain("active:scale-[0.98]")
    expect(container.querySelector('[data-slot="response-switcher-count"]')?.className).toContain(
      "s02-check-pop"
    )
  })

  it("example stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText(/First attempt/i)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /next response/i }))
    expect(screen.getByText(/Second attempt/i)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over"
    )
  })
})
