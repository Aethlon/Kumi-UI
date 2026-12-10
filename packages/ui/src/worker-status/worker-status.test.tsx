import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WorkerStatus } from "./worker-status"
import { workerStatusVariants } from "./worker-status.variants"
import Example from "./examples/worker-status"

describe("WorkerStatus", () => {
  it("renders the canonical label and dot for a status", () => {
    const { container } = render(<WorkerStatus status="waiting" />)
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.getAttribute("data-status")).toBe("waiting")
    expect(root?.className).toContain("bg-rx-amber/12")
    expect(screen.getByText("Needs you")).toBeTruthy()
  })

  it("supports a custom label and the plain dense appearance", () => {
    const { container } = render(
      <WorkerStatus status="queued" appearance="plain" label="Position 3" />,
    )
    const root = container.querySelector('[data-slot="worker-status"]')
    expect(root?.className).toContain("px-0")
    expect(screen.getByText("Position 3")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(workerStatusVariants({ status: "done", appearance: "pill" })).toContain(
      "bg-rx-emerald/12",
    )
    expect(workerStatusVariants({ status: "failed" })).toContain("text-rx-rose")
  })
})

describe("WorkerStatusExample", () => {
  it("switches the pill when a status button is clicked", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "failed" }))
    expect(screen.getAllByText("Failed").length).toBeGreaterThan(0)
    expect(screen.getByText(/Status: failed/)).toBeTruthy()
  })
})
