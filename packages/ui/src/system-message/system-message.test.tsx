import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SystemMessage } from "./system-message"
import { systemMessageVariants } from "./system-message.variants"
import Example from "./examples/system-message"

describe("SystemMessage", () => {
  it("renders a centered notice pill", () => {
    const { container } = render(<SystemMessage>Channel created · 4 members</SystemMessage>)
    const root = container.querySelector('[data-slot="system-message"]')
    expect(root?.className).toContain("justify-center")
    expect(container.querySelector('[data-slot="system-message-pill"]')).toBeTruthy()
    expect(screen.getByText("Channel created · 4 members")).toBeTruthy()
  })

  it("exposes variant and size styles", () => {
    expect(systemMessageVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(systemMessageVariants({ size: "sm" })).toContain("text-xs")
  })
})

describe("SystemMessageExample", () => {
  it("toggles quiet styling", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Quiet" }))
    expect(container.querySelector('[data-slot="system-message"]')?.className).toContain("bg-transparent")
  })
})
