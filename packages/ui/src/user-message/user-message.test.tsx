import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UserMessage } from "./user-message"
import { userMessageVariants } from "./user-message.variants"
import Example from "./examples/user-message"

describe("UserMessage", () => {
  it("renders author, time, text and read status", () => {
    const { container } = render(
      <UserMessage time="08:42" status="read">
        Ship it
      </UserMessage>,
    )
    expect(container.querySelector('[data-slot="user-message"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="user-message"]')?.getAttribute("data-status")).toBe("read")
    expect(screen.getByText("Ship it")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("Read")).toBeTruthy()
  })

  it("settles the status icon in on a keyed pop when delivery changes", () => {
    const { container, rerender } = render(<UserMessage status="sending">Hi</UserMessage>)
    const icon = () => container.querySelector('[data-slot="user-message-status-icon"]')
    expect(icon()?.getAttribute("data-status")).toBe("sending")
    expect(icon()?.className).toContain("s02-pop-in")
    rerender(<UserMessage status="read">Hi</UserMessage>)
    expect(icon()?.getAttribute("data-status")).toBe("read")
    expect(screen.getByText("Read")).toBeTruthy()
    expect(container.querySelector('[data-slot="user-message"]')?.getAttribute("data-status")).toBe("read")
  })

  it("aligns messages to the end", () => {
    const { container } = render(<UserMessage>End aligned</UserMessage>)
    expect(container.querySelector('[data-align="end"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="bubble-content"]')).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(userMessageVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("UserMessageExample", () => {
  it("starts at sending and hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Sending")).toBeTruthy()
    expect(screen.getByText(/status: sending/)).toBeTruthy()
    const root = container.querySelector("[data-example='user-message']") as Element
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-handover")).toBe("true")
  })

  it("pauses the example loop on hover", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-example='user-message']") as Element
    fireEvent.mouseEnter(root)
    expect(root.getAttribute("data-loop-active")).toBeNull()
  })
})
