import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TypingBubble } from "./typing-bubble"

describe("TypingBubble", () => {
  it("renders sender, status role and three dots", () => {
    const { container } = render(<TypingBubble sender="Mira" avatarLabel="MI" />)
    expect(screen.getByText("Mira")).toBeTruthy()
    expect(screen.getByRole("status")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]").length).toBe(3)
    expect(screen.getByText("Typing")).toBeTruthy()
  })
  it("keeps the label sr-only when a sender header is shown", () => {
    render(<TypingBubble sender="Mira" label="Mira is typing" />)
    expect(screen.getByText("Mira is typing")).toBeTruthy()
  })
  it("renders custom children instead of dots", () => {
    render(<TypingBubble>Composing…</TypingBubble>)
    expect(screen.getByText("Composing…")).toBeTruthy()
  })
})
