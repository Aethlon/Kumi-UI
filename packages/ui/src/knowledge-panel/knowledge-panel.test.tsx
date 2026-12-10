import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { KnowledgePanel } from "./knowledge-panel"
import Example from "./examples/knowledge-panel"

const SOURCES = [
  { id: "s1", title: "Token architecture", url: "https://example.com/docs", accessed: "08:41" },
]
const FACTS = [
  { id: "f1", text: "Semantic tokens only.", sourceId: "s1", confidence: 94 },
  { id: "f2", text: "Eased tweens only.", confidence: 52 },
]

describe("KnowledgePanel", () => {
  it("shows sources by default with a printed count", () => {
    render(<KnowledgePanel sources={SOURCES} facts={FACTS} />)
    expect(screen.getByText(/1 SOURCES · 2 FACTS/)).toBeTruthy()
    expect(screen.getByText("Token architecture")).toBeTruthy()
    expect(screen.getByText(/ACCESSED 08:41/)).toBeTruthy()
  })

  it("facts tab resolves source titles and prints confidence", () => {
    const onFactSelect = vi.fn()
    render(<KnowledgePanel sources={SOURCES} facts={FACTS} onFactSelect={onFactSelect} />)
    fireEvent.click(screen.getByRole("tab", { name: /Facts/ }))
    expect(screen.getByText(/FROM TOKEN ARCHITECTURE/)).toBeTruthy()
    expect(screen.getByText("94%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Fact: Eased tweens only/ }))
    expect(onFactSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "f2" }))
  })

  it("example tab switch keeps the readout live", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("tab", { name: /Facts/ }))
    fireEvent.click(screen.getByRole("button", { name: /Motion is eased tweens/ }))
    expect(screen.getByText(/LAST SELECTED \/ F3/)).toBeTruthy()
  })

  it("stages tab swaps and the fact selection dot", () => {
    const { container } = render(<KnowledgePanel sources={SOURCES} facts={FACTS} />)
    const panel = () => container.querySelector(".s02-reveal")
    expect(panel()).toBeTruthy()
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")

    fireEvent.click(screen.getByRole("tab", { name: /Facts/ }))
    const fact = screen.getByRole("button", { name: /Fact: Semantic tokens only/ })
    expect(fact.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(fact)
    expect(fact.getAttribute("aria-expanded")).toBe("true")
    expect(fact.querySelector(".s02-check-pop")).toBeTruthy()
    expect(fact.querySelector(".s02-check-pop")?.className).toContain("bg-brand")
    expect(fact.className).toContain("min-h-11")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })
})
