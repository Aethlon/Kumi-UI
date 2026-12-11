import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AssistantMessage } from "../assistant-message/assistant-message"
import { ChatRoom } from "./chat-room"
import { chatRoomVariants } from "./chat-room.variants"
import Example from "./examples/chat-room"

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


describe("ChatRoom", () => {
  it("composes header, list and input bar", () => {
    const onSend = vi.fn()
    const { container } = render(
      <ChatRoom title="Design ops" presence="online" onSend={onSend}>
        <AssistantMessage>Seed turn</AssistantMessage>
      </ChatRoom>,
    )
    expect(container.querySelector('[data-slot="chat-room"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="message-list"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-footer"]')).toBeTruthy()
    expect(screen.getByText("Design ops")).toBeTruthy()
    expect(screen.getByText("Seed turn")).toBeTruthy()
  })

  it("forwards sent text to onSend", () => {
    const onSend = vi.fn()
    render(<ChatRoom title="Room" onSend={onSend} />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hello room" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSend).toHaveBeenCalledWith("hello room")
  })

  it("exposes variants", () => {
    expect(chatRoomVariants({ variant: "framed" })).toContain("rounded-2xl")
    expect(chatRoomVariants({ variant: "plain" })).toBeTruthy()
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatRoomExample", () => {
  it("appends user and assistant turns on send", () => {
    render(<Example />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "standup moved to 9" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText("standup moved to 9")).toBeTruthy()
    expect(screen.getByText("Got it — noted: standup moved to 9")).toBeTruthy()
  })

  it("plays back the scripted turn as the loop steps and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("Standup moved to 9")).toBeTruthy()
    expect(screen.getByText("Got it — noted: Standup moved to 9")).toBeTruthy()

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("scrolls its list with overscroll containment", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="message-list"]')?.className).toContain("overscroll-contain")
  })
})
