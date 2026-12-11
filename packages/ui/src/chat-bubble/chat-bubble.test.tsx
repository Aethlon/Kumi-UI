import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatBubble } from "./chat-bubble"
import { chatBubbleVariants } from "./chat-bubble.variants"
import Example from "./examples/chat-bubble"

/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts),
   which parks every autoplay loop; this helper observes the motion-allowed
   states instead. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}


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

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatBubbleExample", () => {
  it("cycles tone as the loop steps and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(screen.getByText(/tone · assistant/)).toBeTruthy()
    expect(screen.getByText(/assistant message:/)).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/tone · system/)).toBeTruthy()
    expect(screen.getByText("Conversation started in #design-ops")).toBeTruthy()

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("tweens the bubble colors when the tone changes", () => {
    expect(chatBubbleVariants({ tone: "user" })).toContain(
      "[&_[data-slot=bubble-content]]:transition-[background-color,color]",
    )
  })
})
