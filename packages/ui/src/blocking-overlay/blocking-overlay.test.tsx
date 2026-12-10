import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { BlockingOverlay } from "./blocking-overlay"

afterEach(cleanup)

describe("BlockingOverlay", () => {
  it("renders an alertdialog labelled by its title", () => {
    render(
      <BlockingOverlay
        title="Runner unreachable"
        description="The lane pauses until the runner reconnects."
      />
    )
    const dialog = screen.getByRole("alertdialog", { name: "Runner unreachable" })
    expect(dialog.getAttribute("aria-modal")).toBe("true")
    expect(screen.getByText("The lane pauses until the runner reconnects.")).toBeTruthy()
  })

  it("applies the warning and destructive edge variants", () => {
    const { container, rerender } = render(
      <BlockingOverlay variant="warning" title="Heads up" />
    )
    expect(
      container.querySelector('[data-slot="blocking-overlay"]')?.firstElementChild
        ?.className
    ).toContain("border-rx-amber/40")

    rerender(<BlockingOverlay key="d" variant="destructive" title="Blocked" />)
    expect(
      container.querySelector('[data-slot="blocking-overlay"]')?.firstElementChild
        ?.className
    ).toContain("border-destructive/40")
  })

  it("runs primary and secondary actions without auto-dismissing", () => {
    const onAction = vi.fn()
    const onSecondary = vi.fn()
    render(
      <BlockingOverlay
        title="Connection lost"
        description="Retry once the runner is back."
        actionLabel="Retry connection"
        onAction={onAction}
        secondaryLabel="Open runbook"
        onSecondary={onSecondary}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Retry connection" }))
    fireEvent.click(screen.getByRole("button", { name: "Open runbook" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onSecondary).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Connection lost")).toBeTruthy()
  })

  it("hides via the X only when dismissible", () => {
    const onDismiss = vi.fn()
    const { rerender } = render(<BlockingOverlay title="Hard block" />)
    expect(screen.queryByRole("button", { name: "Dismiss blocker" })).toBeNull()

    rerender(
      <BlockingOverlay key="x" dismissible title="Soft block" onDismiss={onDismiss} />
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss blocker" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Soft block")).toBeNull()
  })

  it("renders nothing when closed", () => {
    const { container } = render(<BlockingOverlay open={false} title="Hidden" />)
    expect(container.querySelector('[data-slot="blocking-overlay"]')).toBeNull()
  })
})
