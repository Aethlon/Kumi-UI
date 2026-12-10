import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentQueue } from "./agent-queue"
import Example from "./examples/agent-queue"

afterEach(cleanup)

const WORKERS = [
  { id: "atlas", name: "Atlas", busy: true, job: "Index corpus", progress: 62 },
  { id: "relay", name: "Relay" },
]
const QUEUE = [
  { id: "1", label: "Nightly eval sweep", priority: "high" as const },
  { id: "2", label: "Purge telemetry", priority: "normal" as const },
]

describe("AgentQueue", () => {
  it("renders workers, waiting jobs and the KPI stack", () => {
    const { container } = render(
      <AgentQueue workers={WORKERS} queue={QUEUE} depthHistory={[2, 5, 3]} doneCount={137} failedCount={3} />,
    )
    expect(screen.getByText("Atlas")).toBeTruthy()
    expect(screen.getByText("Nightly eval sweep")).toBeTruthy()
    expect(screen.getByText("137")).toBeTruthy()
    expect(container.querySelector('[data-slot="agent-queue-depth-line"]')).toBeTruthy()
  })

  it("pauses the fleet and resumes it", () => {
    render(<AgentQueue workers={WORKERS} queue={QUEUE} />)
    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(screen.getByText("Paused · 9s")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Resume/ }))
    expect(screen.getByText("1 active")).toBeTruthy()
  })

  it("steps concurrency with pressable 44px controls", () => {
    const { container } = render(<AgentQueue workers={WORKERS} queue={QUEUE} />)
    const plus = screen.getByRole("button", { name: "Increase concurrency" })
    expect(plus.className).toContain("pointer-coarse:min-h-11")
    expect(plus.className).toContain("active:scale-90")
    expect(plus.className).toContain("focus-visible:ring-3")
    const value = () => container.querySelector('[data-slot="agent-queue-concurrency"]')?.textContent
    expect(value()).toBe("2")
    fireEvent.click(plus)
    expect(value()).toBe("3")
    fireEvent.click(screen.getByRole("button", { name: "Decrease concurrency" }))
    expect(value()).toBe("2")
  })

  it("transitions worker progress with a semantic hue", () => {
    const { container } = render(<AgentQueue workers={WORKERS} queue={QUEUE} />)
    const fill = () => container.querySelector('[data-slot="agent-queue-worker-progress"] > span')
    expect(fill()?.getAttribute("style")).toContain("width: 62%")
    expect(fill()?.className).toContain("bg-rx-sky")
    expect(fill()?.className).toContain("transition-[width,background-color]")
    expect(fill()?.className).toContain("motion-reduce:transition-none")

    fireEvent.click(screen.getByRole("button", { name: /Pause/ }))
    expect(fill()?.className).toContain("bg-rx-amber")
  })

  it("keeps the queue list scroll-contained as jobs leave", async () => {
    const { container, rerender } = render(<AgentQueue workers={WORKERS} queue={QUEUE} />)
    const list = container.querySelector("ol")
    expect(list?.className).toContain("overscroll-contain")
    expect(list?.className).toContain("overflow-y-auto")

    rerender(<AgentQueue workers={WORKERS} queue={[QUEUE[1]]} />)
    // AnimatePresence removes the departing job after its exit settles.
    await waitFor(() => expect(screen.queryByText("Nightly eval sweep")).toBeNull())
    expect(screen.getByText("Purge telemetry")).toBeTruthy()
  })
})

describe("AgentQueueExample", () => {
  it("dispatches the next job into a free worker", () => {
    render(<Example />)
    expect(screen.getByText("Queue 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dispatch next job" }))
    expect(screen.getByText("Queue 2")).toBeTruthy()
  })
})
