import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChatHeader } from "./chat-header"
import { chatHeaderVariants } from "./chat-header.variants"
import Example from "./examples/chat-header"

describe("ChatHeader", () => {
  it("renders title, subtitle and presence", () => {
    const { container } = render(
      <ChatHeader title="Design ops" subtitle="4 members" presence="online" />,
    )
    const root = container.querySelector('[data-slot="chat-header"]')
    expect(root?.getAttribute("data-presence")).toBe("online")
    expect(screen.getByText("Design ops")).toBeTruthy()
    expect(screen.getByText("4 members")).toBeTruthy()
    expect(screen.getByText("Online")).toBeTruthy()
  })

  it("fires the back handler from the leading button", () => {
    const onBack = vi.fn()
    render(<ChatHeader title="Room" onBack={onBack} />)
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it("exposes variants", () => {
    expect(chatHeaderVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatHeaderVariants({ size: "sm" })).toContain("py-2")
  })
})

describe("ChatHeaderExample", () => {
  it("updates presence from the group buttons", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "busy" }))
    expect(screen.getByText("Busy")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Voice call" }))
    expect(screen.getByText("Voice call")).toBeTruthy()
  })
})
