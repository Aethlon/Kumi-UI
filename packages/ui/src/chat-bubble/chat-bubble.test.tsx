import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChatBubble } from "./chat-bubble"
import { chatBubbleVariants } from "./chat-bubble.variants"
import Example from "./examples/chat-bubble"

describe("ChatBubble", () => {
  it("renders user tone aligned to the end with bubble content", () => {
    const { container } = render(<ChatBubble tone="user">Ship it</ChatBubble>)
    const root = container.querySelector('[data-slot="chat-bubble"]')
    expect(root?.getAttribute("data-tone")).toBe("user")
    expect(root?.className).toContain("justify-end")
    expect(screen.getByText("Ship it")).toBeTruthy()
    expect(container.querySelector('[data-slot="bubble-content"]')).toBeTruthy()
  })

  it("renders system tone centered", () => {
    const { container } = render(<ChatBubble tone="system">Channel created</ChatBubble>)
    expect(container.querySelector('[data-slot="chat-bubble"]')?.className).toContain("justify-center")
  })

  it("exposes tone variants", () => {
    expect(chatBubbleVariants({ tone: "tool" })).toContain("justify-start")
    expect(chatBubbleVariants({ tone: "assistant" })).toContain("s02-reveal")
  })
})

describe("ChatBubbleExample", () => {
  it("switches tone when a tone button is clicked", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "user" }))
    expect(screen.getByText("Ship the top 10 to the console.")).toBeTruthy()
    expect(screen.getByText(/tone · user/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "tool" }))
    expect(screen.getByText(/tone · tool/)).toBeTruthy()
  })
})
