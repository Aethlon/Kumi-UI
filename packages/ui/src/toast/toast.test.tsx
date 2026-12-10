import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Button } from "../button/button"
import { Toaster, toast } from "./toast"

function Harness() {
  return (
    <Toaster>
      <Button
        onClick={() =>
          toast.add({
            title: "Deploy complete",
            description: "Live on the grid.",
            type: "success",
          })
        }
      >
        Success toast
      </Button>
      <Button
        onClick={() =>
          toast.add({
            title: "Relay offline",
            description: "Retry window closing.",
            type: "error",
          })
        }
      >
        Error toast
      </Button>
      <Button onClick={() => toast.add({ title: "Third notice", type: "info" })}>
        Third toast
      </Button>
    </Toaster>
  )
}

afterEach(() => {
  vi.useRealTimers()
})

describe("toast", () => {
  it("announces a polite toast and auto-dismisses on its timer", () => {
    vi.useFakeTimers()
    render(<Harness />)

    fireEvent.click(screen.getByRole("button", { name: "Success toast" }))
    expect(screen.getByText("Deploy complete")).toBeTruthy()
    expect(screen.getByText("Live on the grid.")).toBeTruthy()
    expect(document.querySelector('[data-slot="toast-viewport"]')?.getAttribute("aria-live")).toBe(
      "polite",
    )

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.queryByText("Deploy complete")).toBeNull()
  })

  it("mirrors error toasts into the assertive alert region", () => {
    vi.useFakeTimers()
    render(<Harness />)

    fireEvent.click(screen.getByRole("button", { name: "Error toast" }))
    const alert = screen.getByRole("alert")
    expect(alert.textContent).toContain("Relay offline")
    expect(alert.textContent).toContain("Retry window closing.")
  })

  it("pauses the timer while hovered, then resumes and dismisses", () => {
    vi.useFakeTimers()
    render(<Harness />)

    fireEvent.click(screen.getByRole("button", { name: "Success toast" }))
    const viewport = document.querySelector('[data-slot="toast-viewport"]') as HTMLElement

    fireEvent.mouseEnter(viewport)
    act(() => {
      vi.advanceTimersByTime(8000)
    })
    expect(screen.getByText("Deploy complete")).toBeTruthy()

    fireEvent.mouseLeave(viewport)
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.queryByText("Deploy complete")).toBeNull()
  })

  it("closes through the 44px close button", () => {
    vi.useFakeTimers()
    render(<Harness />)

    fireEvent.click(screen.getByRole("button", { name: "Success toast" }))
    fireEvent.mouseEnter(document.querySelector('[data-slot="toast-viewport"]') as HTMLElement)
    const close = screen.getByRole("button", { name: "Close toast" })
    expect(close.className).toContain("size-11")

    fireEvent.click(close)
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByText("Deploy complete")).toBeNull()
  })

  it("stacks at most two toasts and keeps the viewport inside the safe area", () => {
    vi.useFakeTimers()
    render(<Harness />)

    fireEvent.click(screen.getByRole("button", { name: "Success toast" }))
    fireEvent.click(screen.getByRole("button", { name: "Error toast" }))
    fireEvent.click(screen.getByRole("button", { name: "Third toast" }))

    const visible = document.querySelectorAll('[data-slot="toast"]:not([data-limited])')
    expect(visible.length).toBeLessThanOrEqual(2)

    const viewport = document.querySelector('[data-slot="toast-viewport"]')
    expect(viewport?.className).toContain("max(1rem,env(safe-area-inset-bottom))")
  })
})
