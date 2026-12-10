import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentActivityLog } from "./agent-activity-log"
import Example from "./examples/agent-activity-log"

const EVENTS = [
  { time: "09:02:14", kind: "step" as const, actor: "Atlas", text: "Run started" },
  { time: "09:02:31", kind: "tool" as const, actor: "Scout", text: "Vector search", detail: "128 chunks" },
  { time: "09:04:47", kind: "question" as const, actor: "Relay", text: "Proceed now or wait?" },
]

describe("AgentActivityLog", () => {
  it("renders the canonical example with payload details", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("tablist", { name: "Filter activity events" })).toBeTruthy()
    expect(screen.getAllByRole("button", { name: "View payload" }).length).toBeGreaterThan(0)
  })

  it("filters events by kind and replays the staggered list entrance", () => {
    const { container } = render(<AgentActivityLog events={EVENTS} />)
    const list = container.querySelector("ol")
    expect(list?.className).toContain("s02-list-in")

    fireEvent.click(screen.getByRole("tab", { name: "Tools" }))
    expect(container.querySelectorAll("ol > li")).toHaveLength(1)
    expect(screen.getByText("Vector search")).toBeTruthy()
    expect(screen.queryByText("Run started")).toBeNull()
    expect(screen.getByText("1 events shown")).toBeTruthy()

    fireEvent.click(screen.getByRole("tab", { name: "All" }))
    expect(container.querySelectorAll("ol > li")).toHaveLength(3)
  })

  it("reveals the payload with an inline grid reveal driven by the open state", () => {
    render(<AgentActivityLog events={EVENTS} />)
    const toggle = screen.getByRole("button", { name: "View payload" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")

    const reveal = document.getElementById(toggle.getAttribute("aria-controls") as string) as HTMLElement
    expect(reveal.getAttribute("data-state")).toBe("closed")
    expect(reveal.className).toContain("[grid-template-rows:0fr]")
    expect(reveal.hasAttribute("inert")).toBe(true)

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(reveal.getAttribute("data-state")).toBe("open")
    expect(reveal.className).toContain("[grid-template-rows:1fr]")
    expect(reveal.hasAttribute("inert")).toBe(false)
    expect(reveal.textContent).toContain("128 chunks")

    fireEvent.click(screen.getByRole("button", { name: "Hide detail" }))
    expect(reveal.getAttribute("data-state")).toBe("closed")
  })

  it("keeps the detail mounted while closed so the reveal can animate", () => {
    const { container } = render(<AgentActivityLog events={EVENTS} />)
    expect(container.querySelectorAll("pre")).toHaveLength(1)
    expect(container.querySelector("pre")?.textContent).toBe("128 chunks")
  })

  it("gives tabs eased press feedback and 44px touch targets", () => {
    render(<AgentActivityLog events={EVENTS} />)
    const tab = screen.getByRole("tab", { name: "All" })
    expect(tab.className).toContain("min-h-11")
    expect(tab.className).toContain("active:scale-[0.97]")
    expect(tab.className).toContain("ease-[var(--ease-snappy)]")
  })
})
