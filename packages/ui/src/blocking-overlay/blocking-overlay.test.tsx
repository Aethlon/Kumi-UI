import * as React from "react"

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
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
    const { rerender } = render(
      <BlockingOverlay variant="warning" title="Heads up" />
    )
    expect(screen.getByRole("alertdialog").className).toContain("border-rx-amber/40")

    rerender(<BlockingOverlay key="d" variant="destructive" title="Blocked" />)
    expect(screen.getByRole("alertdialog").className).toContain("border-destructive/40")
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

  it("ignores Escape while blocking but honours it when dismissible", async () => {
    const onDismiss = vi.fn()
    const { rerender } = render(<BlockingOverlay title="Hard block" />)

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    expect(screen.getByText("Hard block")).toBeTruthy()

    rerender(<BlockingOverlay key="soft" dismissible title="Soft block" onDismiss={onDismiss} />)
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(onDismiss).toHaveBeenCalledTimes(1)
    })
  })

  it("blocks outside press", () => {
    render(<BlockingOverlay title="Hard block" />)

    const backdrop = document.querySelector('[data-slot="blocking-overlay-backdrop"]')
    fireEvent.pointerDown(backdrop as Element, { pointerType: "mouse" })
    fireEvent.mouseDown(backdrop as Element)
    fireEvent.click(backdrop as Element)

    expect(screen.getByRole("alertdialog", { name: "Hard block" })).toBeTruthy()
  })

  it("restores focus to the previously focused element after dismissal", async () => {
    function Host() {
      const [open, setOpen] = React.useState(false)
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Outside
          </button>
          <BlockingOverlay
            open={open}
            dismissible
            title="Soft block"
            onDismiss={() => setOpen(false)}
          />
        </div>
      )
    }
    render(<Host />)

    const outside = screen.getByRole("button", { name: "Outside" })
    outside.focus()
    fireEvent.click(outside)

    await waitFor(() => {
      expect(
        screen.getByRole("alertdialog", { name: "Soft block" }).contains(document.activeElement)
      ).toBe(true)
    })

    fireEvent.click(screen.getByRole("button", { name: "Dismiss blocker" }))

    await waitFor(() => {
      expect(screen.queryByRole("alertdialog", { name: "Soft block" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(outside)
    })
  })

  it("stages its motion with s02 dialog utilities and no springs", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<BlockingOverlay title="Motion" />)

    const dialog = screen.getByRole("alertdialog", { name: "Motion" })
    const backdrop = document.querySelector('[data-slot="blocking-overlay-backdrop"]')

    expect(dialog.className).toContain("data-open:s02-dialog-in")
    expect(dialog.className).toContain("data-closed:s02-dialog-out")
    expect(backdrop?.className).toContain("data-open:s02-overlay-in")
    expect(backdrop?.className).toContain("data-closed:s02-overlay-out")
    expect(dialog.className).not.toContain("ease-spring")
    expect(dialog.className).not.toContain("animate-bounce")
  })

  it("renders nothing when closed", () => {
    const { container } = render(<BlockingOverlay open={false} title="Hidden" />)
    expect(container.querySelector('[data-slot="blocking-overlay"]')).toBeNull()
  })
})
