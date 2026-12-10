import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThinkingBubble } from "./thinking-bubble"

describe("ThinkingBubble", () => {
  it("renders thinking label, role and dots", () => {
    const { container } = render(<ThinkingBubble sender="Assistant" />)
    expect(screen.getByRole("status")).toBeTruthy()
    expect(container.querySelectorAll("[data-typing-dot]").length).toBe(3)
    expect(screen.getByText("Thinking")).toBeTruthy()
  })
  it("shows a custom phase label and elapsed time", () => {
    render(<ThinkingBubble label="Reading sources" elapsedLabel="00:03" />)
    expect(screen.getByText("Reading sources")).toBeTruthy()
    expect(screen.getByText("00:03")).toBeTruthy()
  })
})
