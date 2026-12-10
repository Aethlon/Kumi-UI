import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentCursors } from "./agent-cursors"
import Example from "./examples/agent-cursors"

const TEXT = "First paragraph of the draft.\n\nSecond paragraph of the draft."

const CURSORS = [
  { name: "Researcher", x: 14, y: 20, comment: "Trace matches the spike." },
  { name: "Coder", x: 52, y: 48, comment: "Patch landed." },
]

describe("AgentCursors", () => {
  it("renders the document text and one focusable cursor per agent", () => {
    render(<AgentCursors text={TEXT} cursors={CURSORS} title="Draft" />)
    expect(screen.getByText("First paragraph of the draft.")).toBeTruthy()
    expect(screen.getByText("Second paragraph of the draft.")).toBeTruthy()
    expect(screen.getAllByRole("button")).toHaveLength(2)
    expect(screen.getByText("2 EDITING")).toBeTruthy()
  })

  it("pins a comment on click and closes it again", () => {
    render(<AgentCursors text={TEXT} cursors={CURSORS} />)
    const researcher = screen.getByRole("button", { name: /Researcher: Trace matches/ })
    const describedBy = researcher.getAttribute("aria-describedby")
    expect(describedBy).toBeTruthy()
    const tooltip = document.getElementById(describedBy as string) as HTMLElement
    expect(tooltip.getAttribute("data-open")).toBeNull()
    expect(researcher.getAttribute("aria-expanded")).toBe("false")

    fireEvent.click(researcher)
    expect(researcher.getAttribute("aria-expanded")).toBe("true")
    expect(tooltip.getAttribute("data-open")).toBe("true")
    expect(tooltip.className).toContain("data-[open=true]:opacity-100")

    fireEvent.click(researcher)
    expect(tooltip.getAttribute("data-open")).toBeNull()
  })

  it("closes a pinned comment with Escape", () => {
    render(<AgentCursors text={TEXT} cursors={CURSORS} />)
    const coder = screen.getByRole("button", { name: /Coder: Patch landed/ })
    fireEvent.click(coder)
    expect(coder.getAttribute("aria-expanded")).toBe("true")
    fireEvent.keyDown(coder, { key: "Escape" })
    expect(coder.getAttribute("aria-expanded")).toBe("false")
  })

  it("keeps cursors reachable (no aria-hidden ancestor) with a padded hit area", () => {
    const { container } = render(<AgentCursors text={TEXT} cursors={CURSORS} />)
    const cursor = screen.getByRole("button", { name: /Researcher/ })
    expect(cursor.closest('[aria-hidden="true"]')).toBeNull()
    expect(cursor.className).toContain("p-3")
    expect(cursor.className).toContain("-m-3")
    expect(container.querySelectorAll('[data-slot="agent-cursor"]')).toHaveLength(2)
  })

  it("carries an identity hue on the pointer with the name printed", () => {
    render(<AgentCursors text={TEXT} cursors={CURSORS} />)
    const first = screen.getByRole("button", { name: /Researcher/ })
    const second = screen.getByRole("button", { name: /Coder/ })
    expect(first.textContent).toContain("Researcher")
    expect(first.querySelector(".bg-rx-violet\\/15")).toBeTruthy()
    expect(second.querySelector(".bg-rx-sky\\/15")).toBeTruthy()
  })

  it("renders the canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getAllByText(/RELAY-0420/).length).toBeGreaterThan(0)
  })
})
