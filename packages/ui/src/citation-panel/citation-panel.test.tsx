import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CitationPanel } from "./citation-panel"
import Example from "./examples/citation-panel"

const CITATIONS = [
  {
    id: "c1",
    index: 1,
    title: "Token architecture",
    url: "https://example.com/docs",
    claim: "Semantic tokens only.",
    snippet: "Primitives feed semantics.",
    accessed: "08:41",
  },
]

describe("CitationPanel", () => {
  it("expands the first citation by default with claim, snippet, and actions", () => {
    render(<CitationPanel citations={CITATIONS} />)
    expect(screen.getByText("Semantic tokens only.")).toBeTruthy()
    expect(screen.getByText("Primitives feed semantics.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Jump to claim" })).toBeTruthy()
    const link = screen.getByRole("link", { name: "Open source" })
    expect(link.getAttribute("href")).toBe("https://example.com/docs")
  })

  it("jump action fires onJump with the citation", () => {
    const onJump = vi.fn()
    render(<CitationPanel citations={CITATIONS} onJump={onJump} />)
    fireEvent.click(screen.getByRole("button", { name: "Jump to claim" }))
    expect(onJump).toHaveBeenCalledWith(expect.objectContaining({ id: "c1" }))
  })

  it("example highlights the jumped-to claim", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Jump to claim" }))
    expect(screen.getByText(/JUMPED TO \/ C1/)).toBeTruthy()
  })

  it("toggles the citation body through the open-state reveal", () => {
    const { container } = render(<CitationPanel citations={CITATIONS} />)
    const body = container.querySelector('[data-slot="citation-body"]') as HTMLElement
    expect(body.dataset.state).toBe("open")
    expect(body.className).toContain("[grid-template-rows:1fr]")
    expect(body.className).toContain("motion-reduce:transition-none")

    fireEvent.click(screen.getByRole("button", { name: /Citation 1:/ }))

    expect(body.dataset.state).toBe("closed")
    expect(body.className).toContain("[grid-template-rows:0fr]")
    expect(body.getAttribute("aria-hidden")).toBe("true")
    expect(screen.queryByRole("button", { name: "Jump to claim" })).toBeNull()
  })

  it("wires aria-controls to the body and staggers row entrances", () => {
    const two = [
      ...CITATIONS,
      { ...CITATIONS[0], id: "c2", index: 2, title: "Motion contract" },
    ]
    const { container } = render(<CitationPanel citations={two} />)
    const trigger = screen.getByRole("button", { name: /Citation 1:/ })
    const bodyId = trigger.getAttribute("aria-controls")
    expect(bodyId).toBeTruthy()
    expect(container.querySelector(`#${bodyId}`)).toBeTruthy()

    const rows = Array.from(container.querySelectorAll("ol > li")) as HTMLElement[]
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.99]")
  })
})
