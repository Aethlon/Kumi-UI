import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskDispatcher } from "./task-dispatcher"
import { taskDispatcherVariants } from "./task-dispatcher.variants"
import Example from "./examples/task-dispatcher"

describe("TaskDispatcher", () => {
  it("renders queue depth and capacity in text", () => {
    const { container } = render(<TaskDispatcher queueDepth={4} capacity={3} runningCount={2} />)
    expect(container.querySelector('[data-slot="task-dispatcher"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="task-dispatcher-depth"]')?.textContent).toBe("4")
    expect(screen.getByText(/Depth 4 · dispatched 0 · capacity 3/)).toBeTruthy()
    expect(screen.getByText(/above capacity/)).toBeTruthy()
  })

  it("dispatches and decrements uncontrolled depth", () => {
    const onDispatch = vi.fn()
    const { container } = render(<TaskDispatcher defaultQueueDepth={3} onDispatch={onDispatch} />)
    fireEvent.click(screen.getByRole("button", { name: "Dispatch next" }))
    expect(onDispatch).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="task-dispatcher-depth"]')?.textContent).toBe("2")
  })

  it("pausing disables dispatch and updates the readout", () => {
    render(<TaskDispatcher defaultQueueDepth={2} />)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(
      (screen.getByRole("button", { name: "Dispatch next" }) as HTMLButtonElement).disabled,
    ).toBe(true)
    expect(screen.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("steppers capacity within its bounds", () => {
    const onCapacityChange = vi.fn()
    render(<TaskDispatcher defaultQueueDepth={1} onCapacityChange={onCapacityChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Increase capacity" }))
    expect(onCapacityChange).toHaveBeenCalledWith(4)
    expect(screen.getByLabelText("Capacity 4")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(taskDispatcherVariants({ variant: "quiet" })).toContain("border-transparent")
  })

  it("rolls the depth and capacity readouts on change", () => {
    const { container } = render(<TaskDispatcher defaultQueueDepth={3} />)
    fireEvent.click(screen.getByRole("button", { name: "Dispatch next" }))
    const depth = container.querySelector('[data-slot="task-dispatcher-depth"] span')
    expect(depth?.textContent).toBe("2")
    expect(depth?.className).toContain("motion-safe:animate-")
    expect(depth?.className).toContain("motion-reduce:animate-none")

    fireEvent.click(screen.getByRole("button", { name: "Increase capacity" }))
    const capacity = screen.getByLabelText("Capacity 4").querySelector("span")
    expect(capacity?.className).toContain("motion-safe:animate-")
  })

  it("animates the progress fill and the over-capacity warning", () => {
    const { container } = render(<TaskDispatcher queueDepth={5} capacity={2} />)
    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("100")
    const warning = screen.getByText(/above capacity/)
    expect(warning.className).toContain("s02-pop-in")
    expect(warning.className).toContain("motion-reduce:animate-none")
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain(
      "transition-[width]",
    )
  })

  it("dims the meter while paused and keeps 44px stepper targets", () => {
    const { container } = render(<TaskDispatcher defaultQueueDepth={2} />)
    const stepper = screen.getByRole("button", { name: "Increase capacity" })
    expect(stepper.className).toContain("size-11")
    expect(stepper.className).toContain("active:scale-90")
    expect(stepper.className).toContain("focus-visible:ring-3")

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(container.querySelector('[data-slot="task-dispatcher"]')?.getAttribute("data-paused")).toBe("true")
    expect(screen.getByRole("progressbar").closest("div.flex.flex-col")?.className).toContain("opacity-70")
  })
})

describe("TaskDispatcherExample", () => {
  it("dispatches one task from the example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dispatch next" }))
    expect(screen.getByText(/Queue · 3 waiting/)).toBeTruthy()
  })
})
