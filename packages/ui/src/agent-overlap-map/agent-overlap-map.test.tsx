import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentOverlapMap } from "./agent-overlap-map"
import Example from "./examples/agent-overlap-map"

afterEach(cleanup)

const CONFLICTS = [
  {
    id: "c1",
    resource: "checkout/retry.ts",
    agents: ["Patcher", "Refactor"],
    urgency: "critical" as const,
    summary: "Both branches rewrite the backoff cap.",
  },
  {
    id: "c2",
    resource: "README.md",
    agents: ["Docs", "Release"],
    urgency: "low" as const,
    summary: "Changelog overlaps the install table.",
  },
]

describe("AgentOverlapMap", () => {
  it("renders conflicts sorted by urgency with agent chips", () => {
    const { container } = render(<AgentOverlapMap conflicts={[...CONFLICTS].reverse()} />)
    const rows = [...container.querySelectorAll<HTMLButtonElement>("button[data-conflict-id]")]
    expect(rows.map((row) => row.getAttribute("data-conflict-id"))).toEqual(["c1", "c2"])
    expect(screen.getAllByText("Patcher").length).toBeGreaterThanOrEqual(1)
    expect(container.querySelectorAll("[data-hit]").length).toBeGreaterThan(0)
  })

  it("stages the list and press feedback with reduced-motion escapes", () => {
    const { container } = render(<AgentOverlapMap conflicts={CONFLICTS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector("ul")?.className).toContain("overscroll-contain")
    const row = container.querySelector<HTMLButtonElement>("button[data-conflict-id]")
    expect(row?.className).toContain("active:scale-[0.995]")
    expect(row?.className).toContain("motion-reduce:active:scale-100")
    expect(row?.className).toContain("focus-visible:ring-3")
    // Severity hue lives on the warning indicator, the word stays in the badge.
    expect(row?.querySelector(".text-rx-rose")).toBeTruthy()
    expect(row?.textContent).toContain("critical")
  })

  it("animates the arbitrate footer closed instead of unmounting it", () => {
    const onResolve = vi.fn()
    const { container } = render(<AgentOverlapMap conflicts={CONFLICTS} onResolve={onResolve} />)
    const footer = () => container.querySelector('[data-slot="agent-overlap-footer"]')
    expect(footer()?.getAttribute("data-open")).toBe("true")
    expect(footer()?.className).toContain("grid-rows-[1fr]")

    fireEvent.click(screen.getByRole("button", { name: /Arbitrate checkout\/retry.ts/ }))
    expect(onResolve).toHaveBeenCalledWith("c1")
    // Closed state keeps the node mounted for the exit tween but removes it
    // from the focus order.
    expect(footer()?.getAttribute("data-open")).toBeNull()
    expect(footer()?.getAttribute("aria-hidden")).toBe("true")
    expect(footer()?.className).toContain("grid-rows-[0fr]")
    expect(footer()?.className).toContain("motion-reduce:transition-none")

    const resolvedRow = container.querySelector('button[data-conflict-id="c1"]')
    expect(resolvedRow?.getAttribute("data-resolved")).toBe("true")
    expect(screen.getByText("resolved")).toBeTruthy()
  })

  it("renders an empty state when nothing overlaps", () => {
    render(<AgentOverlapMap conflicts={[]} />)
    expect(screen.getByText("No collisions detected")).toBeTruthy()
  })
})

describe("AgentOverlapMapExample", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    expect(container.querySelectorAll("button[data-conflict-id]").length).toBe(3)
  })
})
