/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/case-model"

const Story = () => <Example />

describe("case-model", () => {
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

  it("toggles a task with press feedback and a check pop", () => {
    render(<Story />)
    const task = screen.getByRole("button", { name: /Draft config patch/ })
    expect(task.getAttribute("aria-pressed")).toBe("false")
    expect(task.className).toContain("min-h-11")
    expect(task.className).toContain("active:scale-[0.98]")

    fireEvent.click(task)

    expect(task.getAttribute("aria-pressed")).toBe("true")
    expect(task.textContent).toContain("done")
    expect(task.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("resets the case back to its initial stages", () => {
    render(<Story />)
    const task = screen.getByRole("button", { name: /Draft config patch/ })
    fireEvent.click(task)
    expect(task.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Reset case" }))
    expect(screen.getByRole("button", { name: /Draft config patch/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("stages stage entrances with a bounded stagger", () => {
    const { container } = render(<Story />)
    const stages = Array.from(container.querySelectorAll("[data-stage]")) as HTMLElement[]
    expect(stages.length).toBeGreaterThanOrEqual(2)
    expect(stages[0]?.style.animationDelay).toBe("0ms")
    expect(stages[1]?.style.animationDelay).toBe("60ms")
  })
})
