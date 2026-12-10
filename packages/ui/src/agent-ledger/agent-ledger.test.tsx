import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentLedger } from "./agent-ledger"
import Example from "./examples/agent-ledger"

const ENTRIES = [
  { id: "1", action: "Created", target: "checkout/retry.ts", time: "08:43:11" },
  { id: "2", action: "Edited", target: "runbook.md", time: "08:44:02", undone: true },
]

describe("agent-ledger", () => {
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

  it("toggles an entry between applied and undone with an animated indicator", () => {
    const { container } = render(<AgentLedger entries={ENTRIES} />)
    const firstRow = container.querySelector('li[data-state="applied"]')
    expect(firstRow?.querySelector(".bg-rx-emerald")).toBeTruthy()

    fireEvent.click(screen.getAllByRole("button", { name: /Undo/ })[0])
    const undoneRow = container.querySelector('li[data-state="undone"]')
    expect(undoneRow?.querySelector(".bg-rx-amber\\/70")).toBeTruthy()
    expect(screen.getAllByText("Undone").length).toBeGreaterThan(0)

    fireEvent.click(screen.getAllByRole("button", { name: /Restore/ })[0])
    expect(container.querySelector('li[data-state="applied"]')).toBeTruthy()
  })

  it("filters the list and re-stages its entrance", () => {
    const { container } = render(<AgentLedger entries={ENTRIES} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    fireEvent.click(screen.getByRole("tab", { name: "undone" }))
    expect(screen.getByRole("tab", { name: "undone" }).getAttribute("aria-selected")).toBe("true")
    expect(container.querySelectorAll("li")).toHaveLength(1)
    fireEvent.click(screen.getByRole("tab", { name: "active" }))
    expect(container.querySelectorAll("li")).toHaveLength(1)
  })

  it("keeps filter tabs touch-sized", () => {
    render(<AgentLedger entries={ENTRIES} />)
    expect(screen.getByRole("tab", { name: "all" }).className).toContain("max-sm:min-h-11")
  })
})
