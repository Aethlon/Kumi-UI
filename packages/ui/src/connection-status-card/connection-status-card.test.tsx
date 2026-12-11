/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/connection-status-card"
import { ConnectionStatusCard } from "./connection-status-card"

const Story = () => <Example />

describe("connection-status-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("ConnectionStatusCard", () => {
  it("prints the status word and exposes data-status", () => {
    const { container } = render(<ConnectionStatusCard name="DeepSeek API" status="online" latencyMs={182} detail="V3" />)
    expect(container.querySelector('[data-slot="connection-status-card"]')?.getAttribute("data-status")).toBe("online")
    expect(screen.getByText("Online")).toBeTruthy()
    expect(screen.getByText(/182MS/)).toBeTruthy()
  })

  it("fires onReconnect from the labelled button", () => {
    const onReconnect = vi.fn()
    render(<ConnectionStatusCard name="API" status="error" onReconnect={onReconnect} />)
    expect(screen.getByText("Error")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reconnect" }))
    expect(onReconnect).toHaveBeenCalledTimes(1)
  })

  it("updates its printed status on rerender", () => {
    const { rerender } = render(<ConnectionStatusCard name="API" status="online" />)
    rerender(<ConnectionStatusCard name="API" status="paused" />)
    expect(screen.getByText("Paused")).toBeTruthy()
    expect(screen.queryByText("Online")).toBeNull()
  })
})
