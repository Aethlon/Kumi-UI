import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QueuedMessageBar } from "./queued-message-bar"
import Example from "./examples/queued-message-bar"

const ITEMS = [
  { id: "1", text: "Summarize the logs" },
  { id: "2", text: "Draft the handoff" },
]

describe("queued-message-bar", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByText("Queued")).toBeTruthy()
  })

  it("renders nothing when the queue is empty", () => {
    const { container } = render(<QueuedMessageBar items={[]} />)
    expect(container.firstChild).toBeNull()
  })

  it("prints the count and forwards row actions", () => {
    const onRemove = vi.fn()
    const onSendNow = vi.fn()
    const { container } = render(
      <QueuedMessageBar items={ITEMS} onRemove={onRemove} onSendNow={onSendNow} />
    )
    expect(container.querySelector('[data-slot="queued-message-bar"]')?.getAttribute("data-count")).toBe("2")
    expect(container.querySelector('[data-slot="queued-message-bar-count"]')?.textContent).toBe("2")

    fireEvent.click(screen.getByRole("button", { name: "Send now: Summarize the logs" }))
    expect(onSendNow).toHaveBeenCalledWith("1")

    fireEvent.click(screen.getByRole("button", { name: "Remove queued message: Draft the handoff" }))
    expect(onRemove).toHaveBeenCalledWith("2")
  })
})
