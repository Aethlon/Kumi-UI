/* Smoke test over the canonical example plus back-action and badge-state
   assertions (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConversationHeader } from "./conversation-header"
import Example from "./examples/conversation-header"

const Story = () => <Example />

describe("conversation-header", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("renders title, subtitle and slot badge", () => {
    render(<ConversationHeader title="Launch room" subtitle="6 people" badge={<span>RUNNING</span>} />)
    expect(screen.getByText("Launch room")).toBeTruthy()
    expect(screen.getByText("6 people")).toBeTruthy()
    expect(screen.getByText("RUNNING")).toBeTruthy()
  })

  it("fires onBack from a 44px touch target and omits it without a handler", () => {
    const onBack = vi.fn()
    const { rerender } = render(<ConversationHeader title="Launch room" onBack={onBack} />)
    const back = screen.getByRole("button", { name: "Back to conversations" })
    expect(back.className).toContain("min-h-11")

    fireEvent.click(back)
    expect(onBack).toHaveBeenCalledTimes(1)

    rerender(<ConversationHeader title="Launch room" />)
    expect(screen.queryByRole("button", { name: "Back to conversations" })).toBeNull()
  })

  it("keeps the title truncated inside its flexible column", () => {
    const { container } = render(<ConversationHeader title="A very long conversation title" />)
    expect(container.querySelector('[data-slot="conversation-header"] .truncate')).toBeTruthy()
  })
})
