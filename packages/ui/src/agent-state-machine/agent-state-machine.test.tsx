import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/agent-state-machine"

describe("agent-state-machine", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("selects a state node by click and keyboard", () => {
    render(<Example />)
    const reviewing = screen.getByRole("button", { name: "Reviewing, pending" })
    expect(reviewing.getAttribute("tabindex")).toBe("0")
    expect(reviewing.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(reviewing)
    expect(reviewing.getAttribute("aria-pressed")).toBe("true")
    expect(reviewing.getAttribute("data-selected")).toBe("true")
    expect(screen.getByText("OUT → implementing (1), done (1)")).toBeTruthy()

    const queued = screen.getByRole("button", { name: "Queued, current" })
    fireEvent.keyDown(queued, { key: "Enter" })
    expect(queued.getAttribute("aria-pressed")).toBe("true")
    expect(reviewing.getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText("OUT → researching (1)")).toBeTruthy()
  })

  it("stages edges and nodes once on mount with tweened highlight changes", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll("g.s02-list-in").length).toBe(2)
    const nodeRect = container.querySelector('svg g[role="button"] rect:not([class*="s02-breathe"])')
    expect(nodeRect?.getAttribute("class")).toContain("transition-[fill,stroke,stroke-width,stroke-opacity]")
  })
})
