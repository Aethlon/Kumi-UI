import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { TopicList } from "./topic-list"
import type { Topic } from "./topic-list.types"
import Example from "./examples/topic-list"

const TOPICS: Topic[] = [
  { id: "A", label: "Alpha topic", mentions: 10, size: 20, sentiment: 0.5 },
  { id: "B", label: "Beta topic", mentions: 900, size: 90, sentiment: -0.4 },
  { id: "C", label: "Gamma topic", mentions: 100, size: 40, sentiment: 0.1 },
]

describe("TopicList", () => {
  it("ranks by mentions descending by default", () => {
    const { container } = render(<TopicList topics={TOPICS} />)
    const rows = container.querySelectorAll('[data-slot="topic-card"]')
    expect(rows.length).toBe(3)
    expect(rows[0].textContent).toContain("Beta topic")
    expect(rows[2].textContent).toContain("Alpha topic")
    expect(screen.getByText(/3 TOPICS/)).toBeTruthy()
  })

  it("sorts by sentiment when asked", () => {
    const { container } = render(<TopicList topics={TOPICS} sortBy="sentiment" />)
    const rows = container.querySelectorAll('[data-slot="topic-card"]')
    expect(rows[0].textContent).toContain("Alpha topic")
  })

  it("calls onSelect and tracks selection internally when uncontrolled", () => {
    const onSelect = vi.fn()
    render(<TopicList topics={TOPICS} onSelect={onSelect} />)
    fireEvent.click(screen.getByText("Gamma topic"))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.getByText("SELECTED")).toBeTruthy()
  })

  it("shows the empty label when there are no topics", () => {
    render(<TopicList topics={[]} />)
    expect(screen.getByText("No topics in this window.")).toBeTruthy()
  })

  it("caps rows with maxRows and a footer count", () => {
    render(<TopicList topics={TOPICS} maxRows={2} />)
    expect(screen.getByText(/\+1 MORE TOPICS/)).toBeTruthy()
  })

  it("re-ranks on sortBy change", () => {
    const { container, rerender } = render(<TopicList topics={TOPICS} sortBy="mentions" />)
    let rows = container.querySelectorAll('[data-slot="topic-card"]')
    expect(rows[0].textContent).toContain("Beta topic")
    rerender(<TopicList topics={TOPICS} sortBy="sentiment" />)
    rows = container.querySelectorAll('[data-slot="topic-card"]')
    expect(rows[0].textContent).toContain("Alpha topic")
  })

  it("renders the living example ranked by mentions and selects on click", () => {
    const { container } = render(<Example />)
    const rows = container.querySelectorAll('[data-slot="topic-card"]')
    expect(rows[0].textContent).toContain("Matte obsidian surfaces")
    fireEvent.click(screen.getByText("Deploy latency"))
    expect(screen.getByText("SELECTED")).toBeTruthy()
  })
})
