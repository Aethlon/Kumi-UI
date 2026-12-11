/* Smoke test over the canonical example plus interaction assertions on the
   filter and resolve state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommentsPanel } from "./comments-panel"
import Example from "./examples/comments-panel"

const Story = () => <Example />

const COMMENTS = [
  { id: "1", author: "Priya Nair", text: "Retry or silent refresh?", time: "10:02", kind: "question" as const },
  { id: "2", author: "Jonas Berg", text: "Tightened the intro copy.", time: "10:06", kind: "edit" as const },
  { id: "3", author: "Maya Chen", text: "Legend overlaps the axis.", time: "10:11", kind: "comment" as const },
]

describe("comments-panel", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("filters rows by kind and moves the pressed tab state", () => {
    render(<CommentsPanel comments={COMMENTS} />)
    const questions = screen.getByRole("button", { name: /Questions/ })
    const edits = screen.getByRole("button", { name: /Edits/ })

    expect(questions.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(questions)
    expect(questions.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Retry or silent refresh?")).toBeTruthy()
    expect(screen.queryByText("Tightened the intro copy.")).toBeNull()

    fireEvent.click(edits)
    expect(edits.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Tightened the intro copy.")).toBeTruthy()
    expect(screen.queryByText("Retry or silent refresh?")).toBeNull()
  })

  it("marks a row resolved with a printed word and dims it", () => {
    const onResolve = vi.fn()
    const { container } = render(<CommentsPanel comments={COMMENTS} onResolve={onResolve} />)

    fireEvent.click(screen.getByRole("button", { name: /Resolve comment by Priya/ }))
    expect(onResolve).toHaveBeenCalledWith("1")
    expect(screen.getByText("Resolved")).toBeTruthy()
    const row = container.querySelector('[data-slot="comments-panel-row"]')
    expect(row?.getAttribute("data-resolved")).toBe("true")
    expect(row?.className).toContain("opacity-60")
  })

  it("gives filter tabs a 44px touch target with an eased press", () => {
    render(<CommentsPanel comments={COMMENTS} />)
    const tab = screen.getByRole("button", { name: /All/ })
    expect(tab.className).toContain("min-h-11")
    expect(tab.className).toContain("active:scale-[0.97]")
    expect(tab.className).toContain("ease-[var(--ease-snappy)]")
  })

  it("prints kind words on every row badge", () => {
    render(<CommentsPanel comments={COMMENTS} />)
    expect(screen.getByText("QUESTION")).toBeTruthy()
    expect(screen.getByText("EDIT")).toBeTruthy()
    expect(screen.getByText("COMMENT")).toBeTruthy()
  })
})
