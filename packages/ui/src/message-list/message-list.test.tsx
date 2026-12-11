import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UserMessage } from "../user-message/user-message"
import { MessageList } from "./message-list"
import { messageListVariants } from "./message-list.variants"
import Example from "./examples/message-list"

describe("MessageList", () => {
  it("renders messages inside a polite log region", () => {
    const { container } = render(
      <MessageList>
        <UserMessage>Logged turn</UserMessage>
      </MessageList>,
    )
    expect(container.querySelector('[data-slot="message-list"]')).toBeTruthy()
    const log = screen.getByRole("log", { name: "Messages" })
    expect(log.getAttribute("aria-relevant")).toBe("additions")
    expect(screen.getByText("Logged turn")).toBeTruthy()
  })

  it("shows an empty label without messages", () => {
    render(<MessageList />)
    expect(screen.getByText("No messages yet")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(messageListVariants({ variant: "framed" })).toContain("border-border/35")
    expect(messageListVariants({ density: "compact" })).toContain("gap-2")
  })

  it("reports pinned state and count, with the Latest pill staged out while pinned", () => {
    const { container } = render(
      <MessageList>
        <UserMessage>At the bottom</UserMessage>
      </MessageList>,
    )
    const root = container.querySelector('[data-slot="message-list"]')
    expect(root?.getAttribute("data-pinned")).toBe("true")
    expect(root?.getAttribute("data-count")).toBe("1")
    // inert while staged out, so query the DOM node directly.
    const latest = [...container.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Latest"),
    )!
    expect(latest.className).toContain("opacity-0")
    expect(latest.className).toContain("pointer-events-none")
    expect(latest.className).toContain("min-h-11")
    expect(latest.hasAttribute("inert") || (latest as unknown as { inert?: boolean }).inert).toBeTruthy()
  })

  it("stages Latest in when the log scrolls away from the bottom", () => {
    const { container } = render(
      <MessageList>
        <UserMessage>Scrolled up</UserMessage>
      </MessageList>,
    )
    const log = screen.getByRole("log", { name: "Messages" })
    Object.defineProperties(log, {
      scrollHeight: { value: 1000, configurable: true },
      clientHeight: { value: 200, configurable: true },
      scrollTop: { value: 0, configurable: true, writable: true },
    })
    fireEvent.scroll(log)
    expect(container.querySelector('[data-slot="message-list"]')?.getAttribute("data-pinned")).toBeNull()
    const latest = screen.getByRole("button", { name: /Latest/ })
    expect(latest.className).toContain("opacity-100")
    expect(latest.className.split(/\s+/)).not.toContain("pointer-events-none")
  })
})

describe("MessageListExample", () => {
  it("starts with one message and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getByText("First turn in the room.")).toBeTruthy()
    expect(screen.getByText("1 in list")).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
