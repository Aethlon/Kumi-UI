import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThreadReply } from "./thread-reply"
import Example from "./examples/thread-reply"

describe("ThreadReply", () => {
  it("renders parent preview, body and nested replies", () => {
    render(<ThreadReply sender="Mira" time="09:18" parentAuthor="You" parentText="Ship at noon?" message="Yes." replyCount={1}><p>Nested reply</p></ThreadReply>)
    expect(screen.getByText(/Ship at noon/)).toBeTruthy()
    expect(screen.getByText("Yes.")).toBeTruthy()
    expect(screen.getByText("Nested reply")).toBeTruthy()
  })

  it("collapses nested replies on a staged reveal and notifies", () => {
    const onChange = vi.fn()
    const { container } = render(<ThreadReply message="Body" replyCount={1} onExpandedChange={onChange}><p>Nested</p></ThreadReply>)
    const toggle = screen.getByRole("button", { name: /1 reply/i })
    const reveal = () => container.querySelector('[data-slot="thread-reply-nested"]')
    expect(reveal()?.getAttribute("data-state")).toBe("open")
    expect(reveal()?.className).toContain("[grid-template-rows:1fr]")
    expect(toggle.getAttribute("aria-controls")).toBe(reveal()?.id)
    expect(toggle.className).toContain("min-h-11")

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(onChange).toHaveBeenCalledWith(false)
    expect(reveal()?.getAttribute("data-state")).toBe("closed")
    expect(reveal()?.getAttribute("data-closed")).toBe("true")
    expect(reveal()?.className).toContain("[grid-template-rows:0fr]")
    expect(reveal()?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal()?.hasAttribute("inert")).toBe(true)
    expect(reveal()?.getAttribute("aria-hidden")).toBe("true")

    fireEvent.click(toggle)
    expect(reveal()?.getAttribute("data-state")).toBe("open")
    expect(reveal()?.hasAttribute("inert")).toBe(false)
  })

  it("hands the example loop over on interaction", () => {
    const { container } = render(<Example />)
    fireEvent.pointerDown(container.querySelector("[data-example='thread-reply']") as Element)
    expect(
      container.querySelector("[data-example='thread-reply']")?.getAttribute("data-handover"),
    ).toBe("true")
  })
})
