import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/quality-gate"

describe("quality-gate", () => {
  it("renders its canonical example with a pending verdict", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="quality-gate"]')).toBeTruthy()
    expect(container.querySelector('[data-verdict="running"]')).toBeTruthy()
    expect(screen.getByText("Verifying")).toBeTruthy()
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

  it("settles the gate when the checks re-run", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Re-run checks" }))
    expect(container.querySelector('[data-verdict="done"]')).toBeTruthy()
    expect(screen.getByText("All green")).toBeTruthy()
  })

  it("staggers rows and animates status icon swaps", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const row = container.querySelector('li[data-status="fail"], li[data-status="pass"]') as HTMLElement
    expect(row.className).toContain("min-h-11")
    const icon = row.querySelector("span[class*='[animation:s02-item-in']") as HTMLElement
    expect(icon).toBeTruthy()
  })
})
