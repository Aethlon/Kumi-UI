import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SubagentList } from "./subagent-list"
import type { SubagentListItem } from "./subagent-list.types"
import { subagentListVariants } from "./subagent-list.variants"
import Example from "./examples/subagent-list"

const ITEMS: SubagentListItem[] = [
  { id: "builder", name: "Builder", task: "Rewrite panels", status: "running", progress: 62, runId: "A101" },
  { id: "scribe", name: "Scribe", task: "Write docs", status: "done", progress: 100, runId: "A099" },
]

describe("SubagentList", () => {
  it("renders rows with task, run id, progress and status", () => {
    render(<SubagentList items={ITEMS} />)
    expect(screen.getByText("Rewrite panels")).toBeTruthy()
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("#A099")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
  })

  it("selects a row and fires onSelect", () => {
    const onSelect = vi.fn()
    render(<SubagentList items={ITEMS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Scribe/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "scribe" }))
  })

  it("shows the empty label when there are no items", () => {
    render(<SubagentList items={[]} />)
    expect(screen.getByText("No subagents spawned yet.")).toBeTruthy()
  })

  it("supports the quiet variant", () => {
    expect(subagentListVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("highlights the selected row, staggers the roster and tweens status", () => {
    const { container } = render(<SubagentList items={ITEMS} />)
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    const selected = screen.getByRole("button", { name: /Builder/ })
    expect(selected.getAttribute("aria-pressed")).toBe("true")
    expect(selected.className).toContain("ring-1")
    expect(selected.className).toContain("active:scale-[0.99]")
    expect(container.querySelectorAll('[data-motion="status"]')).toHaveLength(2)
    expect(container.querySelector('[data-motion="roll"]')).toBeTruthy()
  })

  it("example toggles the empty state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Show empty state" }))
    expect(screen.getByText("No subagents spawned yet.")).toBeTruthy()
  })
})
