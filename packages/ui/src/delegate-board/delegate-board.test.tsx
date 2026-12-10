import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DelegateBoard } from "./delegate-board"
import Example from "./examples/delegate-board"

const AGENTS = [
  { id: "atlas", name: "Atlas", busyMinutes: 6 },
  { id: "scout", name: "Scout", busyMinutes: 14 },
]
const TASKS = [
  { id: "t1", title: "Verify canary", estimateMinutes: 4 },
  { id: "t2", title: "Audit bucket", estimateMinutes: 7 },
]

describe("DelegateBoard", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="delegate-board"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("assigns the selected task to an agent and updates its load", () => {
    const { container } = render(<DelegateBoard agents={AGENTS} tasks={TASKS} />)
    const atlasLoad = () =>
      container.querySelector('[aria-label="Atlas projected load 43%"]') as HTMLElement | null
    expect(atlasLoad()).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Verify canary/ }))
    fireEvent.click(screen.getAllByRole("button", { name: "Assign" })[0] as HTMLElement)

    expect(screen.queryByRole("button", { name: /Verify canary/ })).toBeNull()
    expect(screen.getByText(/BUSY ~10M · 1 TASKS/)).toBeTruthy()
    expect(container.querySelector('[aria-label="Atlas projected load 71%"]')).toBeTruthy()
  })

  it("auto-routes every queued task and reveals the empty queue inline", () => {
    const { container } = render(<DelegateBoard agents={AGENTS} tasks={TASKS} />)
    const reveal = container.querySelector('[data-open="false"]') as HTMLElement
    expect(reveal).toBeTruthy()

    fireEvent.click(screen.getByRole("switch", { name: "Auto-route tasks" }))
    expect(container.querySelector('[data-open="true"]')).toBeTruthy()
    expect(screen.getByText("All queued work assigned.")).toBeTruthy()
    expect(screen.getByText("Auto")).toBeTruthy()
  })

  it("keeps 44px touch targets and reduced-motion-safe fills", () => {
    const { container } = render(<DelegateBoard agents={AGENTS} tasks={TASKS} />)
    const queueItem = screen.getByRole("button", { name: /Verify canary/ })
    expect(queueItem.className).toContain("min-h-11")
    expect(queueItem.className).toContain("active:scale-[0.98]")
    const assign = screen.getAllByRole("button", { name: "Assign" })[0] as HTMLElement
    expect(assign.className).toContain("min-h-11")
    const fill = container.querySelector('[data-part="load-fill"]') as HTMLElement
    expect(fill.className).toContain("transition-[width]")
    expect(fill.className).toContain("motion-reduce:transition-none")
  })
})
