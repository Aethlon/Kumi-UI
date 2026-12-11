import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatInputBar } from "./chat-input-bar"
import { chatInputBarVariants } from "./chat-input-bar.variants"
import Example from "./examples/chat-input-bar"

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


describe("ChatInputBar", () => {
  it("submits trimmed text and clears when uncontrolled", () => {
    const onSubmit = vi.fn()
    render(<ChatInputBar placeholder="Message the room" onSubmit={onSubmit} />)
    const input = screen.getByLabelText("Message")
    fireEvent.change(input, { target: { value: "  hello room  " } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("hello room")
    expect(input).toHaveValue("")
  })

  it("keeps send disabled for empty text", () => {
    render(<ChatInputBar onSubmit={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", true)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hi" } })
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", false)
  })

  it("fires the attach handler", () => {
    const onAttach = vi.fn()
    render(<ChatInputBar onAttach={onAttach} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach file" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
  })

  it("exposes variants", () => {
    expect(chatInputBarVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatInputBarVariants({ size: "sm" })).toContain("min-h-8")
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatInputBarExample", () => {
  it("reports the sent text and count", () => {
    render(<Example />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "standup at 9" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText(/Sent: standup at 9 · 1 sent/)).toBeTruthy()
  })

  it("fills the draft and enables send as the loop steps, then sends it", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const input = screen.getByLabelText("Message")
    const form = container.querySelector('[data-slot="chat-input-bar"]')
    expect(input).toHaveValue("")
    expect(form?.getAttribute("data-can-send")).toBeNull()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(input).toHaveValue("Standup moved to 9")
    expect(form?.getAttribute("data-can-send")).toBe("true")
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", false)

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(input).toHaveValue("")
    expect(screen.getByText(/Sent: Standup moved to 9 · 1 sent/)).toBeTruthy()
  })

  it("hands over permanently on the first pointer interaction", () => {
    motionEnabled()
    const { container } = render(<Example />)
    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
