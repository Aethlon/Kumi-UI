/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Badge } from "./badge"
import Example from "./examples/badge"

const Story = () => <Example />

afterEach(cleanup)

describe("badge", () => {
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

describe("Badge micro-interactions", () => {
  it("gives interactive badges press scale(0.98) and a 44px touch height", () => {
    render(
      <Badge render={<a href="/runs/42" />} variant="link">
        View run 42
      </Badge>,
    )
    const link = screen.getByRole("link", { name: "View run 42" })
    expect(link.className).toContain("active:scale-[0.98]")
    expect(link.className).toContain("[a]:min-h-11")
    expect(link.className).toContain("duration-[120ms]")
    expect(link.className).toContain("motion-reduce:transition-none")

    fireEvent.pointerDown(link, { button: 0 })
    fireEvent.pointerUp(link)
    expect(link.getAttribute("href")).toBe("/runs/42")
  })

  it("keeps plain badges as labels without press scaling surprises on span", () => {
    const { container } = render(<Badge variant="secondary">MIRROR</Badge>)
    const badge = container.querySelector('[data-slot="badge"]') as HTMLElement
    expect(badge.tagName).toBe("SPAN")
    expect(badge.className).toContain("transition-all")
    expect(badge.className).toContain("duration-150")
  })

  it("fires click once on an interactive badge button render", () => {
    const onClick = vi.fn()
    render(
      <Badge render={<button type="button" onClick={onClick} />}>ONLINE</Badge>,
    )
    const button = screen.getByRole("button", { name: "ONLINE" })
    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
