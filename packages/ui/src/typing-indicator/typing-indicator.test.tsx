import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TypingIndicator } from "./typing-indicator"
import Example from "./examples/typing-indicator"

describe("TypingIndicator", () => {
  it("renders the label and three dots in one status region", () => {
    const { container } = render(<TypingIndicator label="Reading 3 files" />)
    expect(screen.getByRole("status")).toBeTruthy()
    expect(screen.getByText("Reading 3 files")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]")).toHaveLength(3)
  })

  it("keeps the label sr-only when showLabel is false", () => {
    const { container } = render(<TypingIndicator label="Agent is typing" showLabel={false} />)
    expect(container.querySelector(".sr-only")?.textContent).toBe("Agent is typing")
    expect(container.querySelector('[data-slot="typing-indicator-label"]')).toBeNull()
  })

  it("settles statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<TypingIndicator label="Planning" />)
    expect(container.querySelector('[data-slot="typing-indicator"]')?.getAttribute("data-motion")).toBe("static")
    expect(container.querySelector('[data-slot="typing-indicator-label"]')?.getAttribute("data-motion")).toBe("static")
    expect(container.querySelector('[data-slot="typing-indicator-dots"]')?.getAttribute("data-motion")).toBe("static")
  })

  it("marks the paused state and holds the dot wave", () => {
    const { container } = render(<TypingIndicator paused />)
    const root = container.querySelector('[data-slot="typing-indicator"]')
    expect(root?.getAttribute("data-paused")).toBe("true")
    expect(root?.getAttribute("data-motion")).toBe("paused")
    expect(container.querySelector('[data-slot="typing-indicator-dots"]')?.getAttribute("data-motion")).toBe("static")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("hands the example loop over on interaction and pins the first label under reduced motion", () => {
    const { container } = render(<Example />)
    expect(screen.getAllByText("Planning the change").length).toBeGreaterThan(0)
    fireEvent.pointerDown(container.querySelector("[data-example='typing-indicator']") as Element)
    expect(
      container.querySelector("[data-example='typing-indicator']")?.getAttribute("data-handover"),
    ).toBe("true")
  })

  it("pauses the example loop on hover", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-example='typing-indicator']") as Element
    fireEvent.mouseEnter(root)
    expect(root.getAttribute("data-loop-active")).toBeNull()
    expect(container.querySelector('[data-slot="typing-indicator"]')?.getAttribute("data-paused")).toBe("true")
  })
})
