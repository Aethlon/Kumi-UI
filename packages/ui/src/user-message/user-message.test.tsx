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
  it("updates the delivery status readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "sending" }))
    expect(screen.getByText("Sending")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "delivered" }))
    expect(screen.getByText("Delivered")).toBeTruthy()
  })
})
