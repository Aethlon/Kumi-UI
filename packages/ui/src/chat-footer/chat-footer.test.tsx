import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChatFooter } from "./chat-footer"
import { chatFooterVariants } from "./chat-footer.variants"
import Example from "./examples/chat-footer"

describe("ChatFooter", () => {
  it("renders composer content and hint", () => {
    const { container } = render(
      <ChatFooter hint="Enter to send">
        <span>Composer slot</span>
      </ChatFooter>,
    )
    expect(container.querySelector('[data-slot="chat-footer"]')).toBeTruthy()
    expect(screen.getByText("Composer slot")).toBeTruthy()
    expect(screen.getByText("Enter to send")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chatFooterVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatFooterVariants({ size: "sm" })).toContain("py-2")
  })
})

describe("ChatFooterExample", () => {
  it("reports send state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(screen.getByText("sent · just now")).toBeTruthy()
  })
})
