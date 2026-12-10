import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import Example from "./examples/hover-card"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card"

afterEach(cleanup)

function expectResolvableAriaReferences(container: HTMLElement) {
  const attrs = ["aria-labelledby", "aria-describedby"]
  for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
    for (const attr of attrs) {
      for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
        const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
        expect(target, `${attr}=${id} resolves`).toBeTruthy()
      }
    }
  }
}

describe("hover-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    expectResolvableAriaReferences(container)
  })

  it("opens on hover and reports the change", async () => {
    render(<Example />)
    fireEvent.mouseEnter(screen.getByRole("button", { name: "@kumi" }))
    expect(await screen.findByText(/Agentic infrastructure for the grid/)).toBeTruthy()
    expect(screen.getByText("card open")).toBeTruthy()
  })

  it("opens on focus and closes on Escape", async () => {
    render(
      <HoverCard>
        <HoverCardTrigger delay={0}>@focus</HoverCardTrigger>
        <HoverCardContent>Focus preview</HoverCardContent>
      </HoverCard>
    )
    fireEvent.focus(screen.getByText("@focus"))
    expect(await screen.findByText("Focus preview")).toBeTruthy()

    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Focus preview")).toBeNull())
  })
})
