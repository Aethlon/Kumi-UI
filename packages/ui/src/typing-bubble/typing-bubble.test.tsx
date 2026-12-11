import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TypingBubble } from "./typing-bubble"
import Example from "./examples/typing-bubble"

describe("TypingBubble", () => {
  it("renders sender, one status region and three dots", () => {
    const { container } = render(<TypingBubble sender="Mira" avatarLabel="MI" />)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]").length).toBe(3)
  })

  it("exposes the default label as the accessible name and hides the dots", () => {
    const { container } = render(<TypingBubble />)
    const status = screen.getByRole("status", { name: "Typing" })
    expect(status.getAttribute("aria-label")).toBe("Typing")
    expect(
      container.querySelector('[data-slot="typing-bubble-dots"]')?.getAttribute("aria-hidden"),
    ).toBe("true")
  })

  it("renders a matte bordered surface with clearly visible dots", () => {
    const { container } = render(<TypingBubble />)
    const surface = container.querySelector('[data-slot="bubble-content"]')
    expect(surface?.className).toContain("rounded-2xl")
    expect(surface?.className).toContain("border")
    expect(surface?.className).toContain("border-border/35")
    expect(surface?.className).toContain("bg-muted/60")
    for (const dot of container.querySelectorAll("[data-typing-dot]")) {
      expect(dot.className).toContain("size-1.5")
      expect(dot.className).toContain("bg-foreground")
      expect(dot.className).toContain("rounded-full")
    }
  })

  it("shrinks the dots to 5px at sm size", () => {
    const { container } = render(<TypingBubble size="sm" />)
    const dot = container.querySelector("[data-typing-dot]")
    expect(dot?.className).toContain("size-[5px]")
  })

  it("keeps the label as sr-only status text when a sender header is shown", () => {
    const { container } = render(<TypingBubble sender="Mira" label="Mira is typing" />)
    expect(container.querySelector(".sr-only")?.textContent).toBe("Mira is typing")
    expect(container.querySelector('[data-slot="typing-bubble-label"]')).toBeNull()
  })

  it("settles the label statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<TypingBubble label="Composing" />)
    const root = container.querySelector('[data-slot="typing-bubble"]')
    expect(root?.getAttribute("data-motion")).toBe("static")
    const label = container.querySelector('[data-slot="typing-bubble-label"]')
    expect(label?.getAttribute("data-motion")).toBe("static")
    expect(label?.getAttribute("aria-hidden")).toBe("true")
    expect(
      container.querySelector('[data-slot="typing-bubble-dots"]')?.getAttribute("data-motion"),
    ).toBe("static")
  })

  it("marks the paused state and holds the dot wave", () => {
    const { container } = render(<TypingBubble paused />)
    const root = container.querySelector('[data-slot="typing-bubble"]')
    expect(root?.getAttribute("data-paused")).toBe("true")
    expect(root?.getAttribute("data-motion")).toBe("paused")
    expect(
      container.querySelector('[data-slot="typing-bubble-dots"]')?.getAttribute("data-motion"),
    ).toBe("static")
  })

  it("renders custom children instead of dots", () => {
    const { container } = render(<TypingBubble>Composing…</TypingBubble>)
    expect(screen.getByText("Composing…")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]").length).toBe(0)
  })

  it("hands the example loop over on interaction", () => {
    const { container } = render(<Example />)
    const button = screen.getByRole("button", { name: "Next typer" })
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(
      container.querySelector("[data-example='typing-bubble']")?.getAttribute("data-handover"),
    ).toBe("true")
  })

  it("pauses the example loop on hover and freezes the dots", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-example='typing-bubble']") as Element
    fireEvent.mouseEnter(root)
    expect(root.getAttribute("data-loop-active")).toBeNull()
    expect(container.querySelector('[data-slot="typing-bubble"]')?.getAttribute("data-paused")).toBe("true")
  })
})
