import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentMonitor } from "./agent-monitor"
import Example from "./examples/agent-monitor"

afterEach(cleanup)

const BASE = {
  name: "Coder",
  role: "Implementation agent",
  currentStep: "Applying the heartbeat patch",
  elapsedSeconds: 74,
  live: false,
}

describe("AgentMonitor", () => {
  it("renders identity, current step, timer and stats", () => {
    render(<AgentMonitor {...BASE} costSoFar={0.42} tokensSoFar={21340} finishedSteps={[{ label: "Read contract" }]} />)
    expect(screen.getByText("Coder")).toBeTruthy()
    expect(screen.getByText("Applying the heartbeat patch")).toBeTruthy()
    expect(screen.getByRole("timer").textContent).toContain("01:14")
    expect(screen.getByText("$0.42")).toBeTruthy()
    expect(screen.getByText("21.3k")).toBeTruthy()
  })

  it("reveals the approval block from open state and forwards decisions", () => {
    const onApprove = vi.fn()
    const onDeny = vi.fn()
    const { container } = render(
      <AgentMonitor
        {...BASE}
        approvalTitle="Apply patch to 3 files"
        command="git apply relay-heartbeat.patch"
        onApprove={onApprove}
        onDeny={onDeny}
      />,
    )
    const approval = () => container.querySelector('[data-slot="agent-monitor-approval"]')
    expect(approval()?.getAttribute("data-open")).toBe("true")
    expect(approval()?.className).toContain("grid-rows-[1fr]")
    expect(approval()?.className).toContain("motion-reduce:transition-none")

    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(onApprove).toHaveBeenCalledTimes(1)
  })

  it("keeps the closed approval mounted but inert for the exit tween", () => {
    const { container } = render(<AgentMonitor {...BASE} />)
    const approval = container.querySelector('[data-slot="agent-monitor-approval"]')
    expect(approval?.getAttribute("data-open")).toBeNull()
    expect(approval?.getAttribute("aria-hidden")).toBe("true")
    expect(approval?.className).toContain("grid-rows-[0fr]")
  })

  it("colors the attention indicator and pairs it with a word", () => {
    const { container } = render(
      <AgentMonitor {...BASE} command="git apply" approvalTitle="Apply patch" />,
    )
    const approval = container.querySelector('[data-slot="agent-monitor-approval"]')
    expect(approval?.querySelector(".text-rx-amber")).toBeTruthy()
    expect(approval?.textContent).toContain("Awaiting OK")
    expect(approval?.querySelector("[class*='inset_2px_0_0_var(--rx-amber)']")).toBeTruthy()
  })

  it("does not render the live dot under reduced motion", () => {
    const { container } = render(<AgentMonitor {...BASE} live />)
    expect(container.querySelector(".bg-rx-sky")).toBeNull()
    expect(container.querySelector('[data-slot="agent-monitor-timer"]')).toBeTruthy()
  })
})

describe("AgentMonitorExample", () => {
  it("approves the pending action and appends a finished step", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(screen.getByText(/Decision .* approved/)).toBeTruthy()
    expect(screen.getByText("Applied heartbeat patch")).toBeTruthy()
  })
})
