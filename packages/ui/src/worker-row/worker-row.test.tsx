import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WorkerRow } from "./worker-row"
import { workerRowVariants } from "./worker-row.variants"
import Example from "./examples/worker-row"

describe("WorkerRow", () => {
  it("renders name, task, progress and status text", () => {
    const { container } = render(
      <WorkerRow
        name="Builder"
        role="Implementation"
        task="settings.tsx"
        status="running"
        progress={62}
        meta="03:12"
      />,
    )
    expect(container.querySelector('[data-slot="worker-row"]')).toBeTruthy()
    expect(screen.getByText("Builder")).toBeTruthy()
    expect(screen.getByText("settings.tsx")).toBeTruthy()
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Builder progress" })).toBeTruthy()
  })

  it("fires onSelect from a real button and marks selection", () => {
    const onSelect = vi.fn()
    render(<WorkerRow name="Explorer" status="idle" selected onSelect={onSelect} />)
    const button = screen.getByRole("button", { name: "Explorer" })
    expect(button.getAttribute("aria-current")).toBe("true")
    fireEvent.click(button)
    expect(onSelect).toHaveBeenCalledWith("Explorer")
  })

  it("exposes token-only variants", () => {
    expect(workerRowVariants({ variant: "boxed" })).toContain("border-border/35")
    expect(workerRowVariants({ size: "compact" })).toContain("min-h-10")
  })

  it("tweens selection and progress with motion-safe classes", () => {
    render(<WorkerRow name="Builder" status="running" progress={62} selected onSelect={() => {}} />)
    const button = screen.getByRole("button", { name: "Builder" })
    expect(button.getAttribute("data-selected")).toBe("true")
    expect(button.hasAttribute("data-interactive")).toBe(true)
    expect(button.className).toContain("active:scale-[0.995]")
    expect(button.className).toContain("focus-visible:ring-3")

    const bar = button.querySelector('[role="progressbar"] > span')
    expect(bar?.className).toContain("duration-500")
    expect(bar?.className).toContain("motion-reduce:transition-none")
  })
})

describe("WorkerRowExample", () => {
  it("selects a worker, then pauses it", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Explorer" }))
    expect(screen.getByText(/Selected · Explorer/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause selected" }))
    expect(screen.getByRole("button", { name: "Resume selected" })).toBeTruthy()
  })
})
