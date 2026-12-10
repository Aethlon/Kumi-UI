/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FanOutGrid } from "./fan-out-grid"
import Example from "./examples/fan-out-grid"

const Story = () => <Example />

describe("fan-out-grid", () => {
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

  it("selects a shard, reveals its detail and staggers the cells", () => {
    const tasks = [
      { id: "a", label: "shard-a", status: "done" as const, worker: "worker-1", duration: "1.2s" },
      { id: "b", label: "shard-b", status: "failed" as const },
    ]
    const { container } = render(<FanOutGrid tasks={tasks} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector("span.s02-check-pop")).toBeTruthy()

    const cell = screen.getByRole("button", { name: "shard-a: done" })
    expect(cell.className).toContain("h-11")
    expect(cell.className).toContain("active:scale-95")
    expect(cell.className).toContain("bg-rx-emerald/80")
    expect(cell.getAttribute("data-status")).toBe("done")

    fireEvent.click(cell)
    expect(cell.getAttribute("aria-pressed")).toBe("true")
    const detail = container.querySelector('[data-slot="fan-out-grid"] .s02-reveal')
    expect(detail?.textContent).toContain("shard-a")
  })
})
