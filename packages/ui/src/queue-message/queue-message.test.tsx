import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QueueMessage } from "./queue-message"
import Example from "./examples/queue-message"

describe("queue-message", () => {
  it("renders the example with its seed item", () => {
    render(<Example />)
    expect(screen.getByText(/First follow-up/)).toBeTruthy()
    expect(screen.getByText(/1 queued/)).toBeTruthy()
  })

  it("queues on Enter, removes, and sends all in order", () => {
    const onSendAll = vi.fn()
    render(<QueueMessage onSendAll={onSendAll} />)
    const field = screen.getByLabelText("Message to queue")
    fireEvent.change(field, { target: { value: "Alpha" } })
    fireEvent.keyDown(field, { key: "Enter" })
    fireEvent.change(field, { target: { value: "Beta" } })
    fireEvent.click(screen.getByRole("button", { name: /Queue/ }))
    expect(screen.getByText("Alpha")).toBeTruthy()
    expect(screen.getByText("Beta")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Remove queued message 1/ }))
    expect(screen.queryByText("Alpha")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /Send all/ }))
    expect(onSendAll).toHaveBeenCalledWith(["Beta"])
    expect(screen.getByText(/Nothing queued yet/)).toBeTruthy()
  })

  it("disables Send all when empty", () => {
    render(<QueueMessage />)
    expect((screen.getByRole("button", { name: /Send all/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("reports the cap state and disables the draft at max", () => {
    const { container } = render(<QueueMessage defaultQueue={["Alpha"]} maxItems={1} />)
    const root = container.querySelector('[data-slot="queue-message"]')
    expect(root?.getAttribute("data-count")).toBe("1")
    expect(root?.getAttribute("data-at-max")).toBe("true")
    expect(screen.getByText(/1 queued · at max/)).toBeTruthy()
    expect((screen.getByLabelText("Message to queue") as HTMLInputElement).disabled).toBe(true)
  })
})
