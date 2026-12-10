import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SandboxStatus } from "./sandbox-status"

describe("sandbox-status", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders meters with rolling values and eased fills", () => {
    const { container } = render(
      <SandboxStatus name="Relay sandbox" cpu={38} memory={61} disk={72} />,
    )
    expect(container.querySelector('[data-slot="sandbox-status"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="progress-indicator"]')).toHaveLength(3)
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
    expect(container.querySelectorAll('[data-motion="roll"]')).toHaveLength(3)
  })

  it("re-keys the status and meter values when props change", () => {
    const { container, rerender } = render(
      <SandboxStatus name="Relay sandbox" status="paused" cpu={10} memory={20} disk={30} />,
    )
    const statusBefore = container.querySelector('[data-motion="status"]')
    const rollBefore = container.querySelector('[data-motion="roll"]')
    rerender(
      <SandboxStatus name="Relay sandbox" status="error" cpu={90} memory={20} disk={30} />,
    )
    expect(container.querySelector('[data-motion="status"]')).not.toBe(statusBefore)
    expect(container.querySelector('[data-motion="roll"]')).not.toBe(rollBefore)
    expect(container.querySelector('[data-slot="sandbox-status"]')?.getAttribute("data-status")).toBe(
      "error",
    )
  })

  it("restart disables the action, flags restarting, then settles", () => {
    vi.useFakeTimers()
    const onRestart = vi.fn()
    const { container } = render(
      <SandboxStatus name="Relay sandbox" cpu={10} memory={20} disk={30} onRestart={onRestart} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Restart/ }))
    expect(onRestart).toHaveBeenCalledTimes(1)
    const button = screen.getByRole("button", { name: /Restarting/ })
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(
      container.querySelector('[data-slot="sandbox-status"]')?.getAttribute("data-restarting"),
    ).toBe("true")
    act(() => {
      vi.advanceTimersByTime(900)
    })
    expect(screen.getByRole("button", { name: /Restart/ })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="sandbox-status"]')?.hasAttribute("data-restarting"),
    ).toBe(false)
  })

  it("keeps the restart action at a 44px touch target with press feedback", () => {
    render(<SandboxStatus name="Relay sandbox" cpu={10} memory={20} disk={30} />)
    const button = screen.getByRole("button", { name: /Restart/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("focus-visible:ring-3")
  })
})
