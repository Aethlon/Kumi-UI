import * as React from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentCard } from "./agent-card"
import type { Status } from "../status-indicator/status-indicator"
import Example from "./examples/agent-card"

function Harness() {
  const [status, setStatus] = React.useState<Status>("running")
  const [progress, setProgress] = React.useState(40)
  return (
    <div>
      <AgentCard
        name="Atlas"
        role="Indexer"
        status={status}
        task={status === "running" ? "Indexing sources" : "Index complete"}
        progress={progress}
        meta="RUN #A013F"
      />
      <button
        type="button"
        onClick={() => {
          setStatus("complete")
          setProgress(90)
        }}
      >
        Advance
      </button>
    </div>
  )
}

describe("AgentCard", () => {
  it("renders identity, status, task, progress and meta", () => {
    const { container } = render(
      <AgentCard name="Atlas" role="Indexer" status="running" task="Indexing" progress={72} meta="RUN #A013F" />,
    )
    const root = container.querySelector('[data-slot="agent-card"]')
    expect(root?.getAttribute("data-status")).toBe("running")
    expect(root?.getAttribute("data-progress")).toBe("72")
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("72")
    expect(screen.getByText("RUN #A013F")).toBeTruthy()
  })

  it("animates a status change by re-keying the indicator", () => {
    const { container, rerender } = render(<AgentCard name="Atlas" status="running" />)
    const first = container.querySelector('[data-slot="agent-card-status"]')
    expect(first?.getAttribute("data-status")).toBe("running")
    rerender(<AgentCard name="Atlas" status="error" />)
    const second = container.querySelector('[data-slot="agent-card-status"]')
    expect(second?.getAttribute("data-status")).toBe("error")
    expect(second).not.toBe(first)
    expect(second?.className).toContain("s02-check-pop")
  })

  it("keeps the progress fill on the smooth easing over the shared primitive", () => {
    const { container } = render(<AgentCard name="Atlas" progress={10} />)
    const progress = container.querySelector('[data-slot="progress"]')
    expect(progress?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(container.querySelector('[data-slot="agent-card"]')?.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="agent-card"]')?.className).toContain(
      "data-[status=running]:[&_[data-slot=progress-indicator]]:bg-rx-sky",
    )
  })

  it("advances status and progress interactively", () => {
    render(<Harness />)
    expect(screen.getByText("Indexing sources")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance" }))
    expect(screen.getByText("Index complete")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("90")
  })

  it("renders the canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Switch agent" })).toBeTruthy()
  })
})
