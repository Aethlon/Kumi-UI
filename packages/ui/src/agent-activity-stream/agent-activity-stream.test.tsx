import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentActivityStream } from "./agent-activity-stream"
import Example from "./examples/agent-activity-stream"

const EVENTS = [
  { time: "08:41:32", label: "Dispatch", actor: "ORCHESTRATOR" },
  { time: "08:41:40", label: "Vector search", actor: "EXPLORER", live: true },
]

describe("AgentActivityStream", () => {
  it("renders every event on the rail", () => {
    render(<AgentActivityStream events={EVENTS} />)
    expect(screen.getByRole("list", { name: "Agent activity" })).toBeTruthy()
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(screen.getByText("Dispatch")).toBeTruthy()
  })

  it("centers a per-row connector on each event dot", () => {
    const { container } = render(<AgentActivityStream events={EVENTS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(EVENTS.length - 1)
    const dot = container.querySelector("li > span[data-live], li > span[aria-hidden][class*='size-[13px]']")
    const rail = rails[0]
    // Class math only (jsdom has no layout): dot top-2 (8px) + half of 13px = 14.5px center.
    const dotClass = dot?.className ?? ""
    const dotCenterY = Number(dotClass.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4 + 13 / 2
    const railTop = Number(rail?.className.match(/top-\[(\d+(?:\.\d+)?)px\]/)?.[1])
    expect(railTop).toBe(dotCenterY)
    const railCenterX = Number(rail?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5
    expect(railCenterX).toBe(13 / 2)
    // The connector crosses exactly the gap-3.5 (0.875rem) between rows.
    expect(rail?.className).toContain("h-[calc(100%+0.875rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-3.5")
  })

  it("marks the live event so its indicator can breathe calmly on phones", () => {
    const { container } = render(<AgentActivityStream events={EVENTS} />)
    const rows = container.querySelectorAll("li")
    expect(rows[0].hasAttribute("data-running")).toBe(false)
    expect(rows[1].getAttribute("data-running")).toBe("true")
    const dot = rows[1].querySelector("[data-live]")
    expect(dot?.className).toContain("s02-breathe")
    expect(dot?.className).toContain("bg-rx-sky")
    expect(rows[1].className).toContain("focus-within:bg-muted/30")
  })

  it("example appends events interactively", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    fireEvent.click(screen.getByRole("button", { name: "Push event" }))
    expect(screen.getAllByRole("listitem")).toHaveLength(4)
    expect(screen.getByText("Tool call settled")).toBeTruthy()
  })
})
