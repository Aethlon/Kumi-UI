import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentSteering } from "./agent-steering"
import Example from "./examples/agent-steering"

const NOTES = [
  { id: "n1", text: "Prefer the small patch", state: "queued" as const },
  { id: "n2", text: "Ship behind the beta flag", state: "applied" as const },
]
const PLAN = ["Read relay.ts", "Draft patch"]

describe("agent-steering", () => {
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

  it("queues a typed note and applies it into the plan", () => {
    render(<AgentSteering notes={NOTES} planSteps={PLAN} />)
    const input = screen.getByPlaceholderText(/Steer active step/)
    fireEvent.change(input, { target: { value: "Keep the diff minimal" } })
    fireEvent.click(screen.getByRole("button", { name: "Queue next" }))

    expect(screen.getByText("Keep the diff minimal")).toBeTruthy()
    const note = screen.getByText("Keep the diff minimal").closest("li")
    expect(note?.getAttribute("data-state")).toBe("queued")

    const applyButtons = screen.getAllByRole("button", { name: "Apply" })
    fireEvent.click(applyButtons[applyButtons.length - 1]!)
    expect(note?.getAttribute("data-state")).toBe("applied")
    expect(screen.getAllByText("Keep the diff minimal").length).toBeGreaterThanOrEqual(2)
  })

  it("interrupts immediately with the drafted note", () => {
    const onInterrupt = vi.fn()
    render(<AgentSteering notes={NOTES} planSteps={PLAN} onInterrupt={onInterrupt} />)
    fireEvent.change(screen.getByPlaceholderText(/Steer active step/), {
      target: { value: "Stop and re-plan" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Interrupt now" }))
    expect(onInterrupt).toHaveBeenCalledWith("Stop and re-plan")
  })

  it("keeps state hues on badges and staggers the note list", () => {
    const { container } = render(<AgentSteering notes={NOTES} planSteps={PLAN} />)
    const queued = container.querySelector('li[data-state="queued"] span[class*="rx-amber"]')
    const applied = container.querySelector('li[data-state="applied"] span[class*="rx-emerald"]')
    expect(queued?.textContent?.toLowerCase()).toBe("queued")
    expect(applied?.textContent?.toLowerCase()).toBe("applied")
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(container.querySelector("ol.s02-list-in")).toBeTruthy()
  })
})
