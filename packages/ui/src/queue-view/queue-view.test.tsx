import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QueueView } from "./queue-view"
import Example from "./examples/queue-view"

const queues = [
  { id: "emails", name: "emails", depth: 42, capacity: 100, throughputPerMin: 18, status: "running" as const },
  { id: "exports", name: "exports", depth: 96, capacity: 100, throughputPerMin: 2, status: "backlogged" as const },
]

describe("QueueView", () => {
  it("renders depth, throughput and status per queue", () => {
    const { container } = render(<QueueView queues={queues} />)
    expect(container.querySelector('[data-slot="queue-view"]')).toBeTruthy()
    expect(container.querySelector('[data-queue="emails"]')?.textContent).toContain("42")
    expect(screen.getByText("18/MIN")).toBeTruthy()
    expect(screen.getByText("Backlogged")).toBeTruthy()
    expect(screen.getByText("138 WAITING")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="progress"]').length).toBe(2)
  })

  it("gives Drain a 44px target and prints status words beside tones", () => {
    const { container } = render(<QueueView queues={queues} onDrain={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Drain emails" }).className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="queue-view"] ul')?.className).toContain("s02-list-in")
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("Backlogged")).toBeTruthy()
  })

  it("shows an empty state with no queues", () => {
    render(<QueueView queues={[]} />)
    expect(screen.getByText("No queues")).toBeTruthy()
  })

  it("calls onDrain with the queue id", () => {
    const onDrain = vi.fn()
    render(<QueueView queues={queues} onDrain={onDrain} />)
    fireEvent.click(screen.getByRole("button", { name: "Drain emails" }))
    expect(onDrain).toHaveBeenCalledWith("emails")
  })

  it("example drains a queue from its own state", () => {
    const { container } = render(<Example />)
    const drain = screen.getByRole("button", { name: "Drain emails" })
    fireEvent.click(drain)
    expect(container.querySelector('[data-queue="emails"]')?.textContent).toContain("37")
    expect(container.querySelector('[data-queue="emails"]')?.textContent).not.toContain("42 / 100")
  })

  it("applies the quiet variant", () => {
    const { container } = render(<QueueView queues={queues} variant="quiet" />)
    expect(container.querySelector('[data-slot="queue-view"]')?.className).toContain("bg-transparent")
  })
})
