import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AssistantMessage } from "../assistant-message/assistant-message"
import { ChatThread } from "./chat-thread"
import { chatThreadVariants } from "./chat-thread.variants"
import Example from "./examples/chat-thread"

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


const replies = <AssistantMessage>Thread reply</AssistantMessage>

describe("ChatThread", () => {
  it("renders parent and indented replies with a count toggle", () => {
    const { container } = render(
      <ChatThread replyCount={3} replies={replies}>
        <AssistantMessage>Parent turn</AssistantMessage>
      </ChatThread>,
    )
    expect(container.querySelector('[data-slot="chat-thread"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-thread-replies"]')).toBeTruthy()
    expect(screen.getByText("Parent turn")).toBeTruthy()
    expect(screen.getByText("Thread reply")).toBeTruthy()
    expect(screen.getByRole("button", { name: /3 replies/ })).toBeTruthy()
  })

  it("collapses replies from the toggle with a staged grid reveal", () => {
    const onOpenChange = vi.fn()
    const { container } = render(
      <ChatThread replyCount={1} replies={replies} onOpenChange={onOpenChange}>
        <AssistantMessage>Parent turn</AssistantMessage>
      </ChatThread>,
    )
    const toggle = screen.getByRole("button", { name: /1 reply/ })
    const repliesSlot = container.querySelector('[data-slot="chat-thread-replies"]')
    expect(repliesSlot?.className).toContain("grid-rows-[1fr]")
    expect(toggle.getAttribute("aria-controls")).toBe(repliesSlot?.id)

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    // Replies stay mounted for the exit tween: collapsed to 0fr, hidden
    // from assistive tech and inert, with closed state on both roots.
    expect(repliesSlot?.className).toContain("grid-rows-[0fr]")
    expect(repliesSlot?.className).toContain("opacity-0")
    expect(repliesSlot?.className).toContain("invisible")
    expect(repliesSlot?.getAttribute("data-closed")).toBe("true")
    expect(repliesSlot?.getAttribute("aria-hidden")).toBe("true")
    expect(repliesSlot?.hasAttribute("inert")).toBe(true)
    expect(container.querySelector('[data-slot="chat-thread"]')?.getAttribute("data-closed")).toBe("true")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("exposes variants", () => {
    expect(chatThreadVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatThreadExample", () => {
  it("collapses replies from the toggle to the 0fr end state", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: /2 replies/ })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(
      container.querySelector('[data-slot="chat-thread-replies"]')?.className,
    ).toContain("grid-rows-[0fr]")
  })

  it("toggles open as the loop steps and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: /2 replies/ })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
