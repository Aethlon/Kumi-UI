import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentBoard, type AgentBoardTask } from "./agent-board"
import Example from "./examples/agent-board"

const TASKS: AgentBoardTask[] = [
  { id: "a", title: "Approve deploy", agent: "Atlas", status: "needs" },
  { id: "b", title: "Index corpus", agent: "Relay", status: "running" },
]

describe("AgentBoard", () => {
  it("renders three lanes and every task", () => {
    const { container } = render(<AgentBoard tasks={TASKS} />)
    expect(container.querySelectorAll("[data-column]")).toHaveLength(3)
    expect(container.querySelectorAll("[data-task]")).toHaveLength(2)
    expect(screen.getByRole("tablist", { name: "Board columns" })).toBeTruthy()
  })

  it("moves a task with the keyboard-accessible lane buttons and announces it", () => {
    const onMove = vi.fn()
    const { container } = render(<AgentBoard tasks={TASKS} onMove={onMove} />)
    fireEvent.click(screen.getByRole("button", { name: "Move Approve deploy to Running" }))

    expect(onMove).toHaveBeenCalledWith("a", "running")
    expect(container.querySelector('[data-column="running"] [data-task="a"]')).toBeTruthy()
    expect(container.querySelector('[data-column="needs"] [data-task="a"]')).toBeNull()
    expect(screen.getByText("Moved Approve deploy to Running")).toBeTruthy()
  })

  it("moves a task by dragging it onto another lane", () => {
    const { container } = render(<AgentBoard tasks={TASKS} />)
    const card = container.querySelector('[data-task="b"]') as HTMLElement
    const done = container.querySelector('[data-column="done"]') as HTMLElement

    fireEvent.dragStart(card)
    fireEvent.dragOver(done)
    expect(done.getAttribute("data-over")).toBe("true")
    fireEvent.drop(done)

    expect(container.querySelector('[data-column="done"] [data-task="b"]')).toBeTruthy()
    expect(done.getAttribute("data-over")).toBeNull()
  })

  it("switches the visible lane on mobile tabs", () => {
    const { container } = render(<AgentBoard tasks={TASKS} />)
    const needs = container.querySelector('[data-column="needs"]') as HTMLElement
    const done = container.querySelector('[data-column="done"]') as HTMLElement
    expect(needs.className).not.toContain("hidden")

    fireEvent.click(screen.getByRole("tab", { name: /Done/ }))
    expect(done.className).not.toContain("hidden")
    expect(needs.className).toContain("hidden")
    expect(screen.getByRole("tab", { name: /Done/ }).getAttribute("data-selected")).toBe("true")
  })

  it("carries eased motion states and 44px touch targets", () => {
    const { container } = render(<AgentBoard tasks={TASKS} />)
    expect(container.querySelector('[data-task]')?.className).toContain("s02-pop-in")
    const tab = screen.getByRole("tab", { name: /Needs you/ })
    expect(tab.className).toContain("min-h-11")
    expect(tab.className).toContain("active:scale-[0.97]")
    expect(tab.className).toContain("ease-[var(--ease-snappy)]")
  })

  it("renders the canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Approve production deploy of RELAY-0420")).toBeTruthy()
  })
})
