import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LogViewerPro } from "./log-viewer-pro"
import { logViewerProVariants } from "./log-viewer-pro.variants"
import Example from "./examples/log-viewer-pro"

const LINES = [
  { id: "1", time: "08:42:01", level: "info" as const, text: "worker connected" },
  { id: "2", time: "08:42:03", level: "warn" as const, text: "retrying request to api after timeout" },
  { id: "3", time: "08:42:04", level: "error" as const, text: "retry budget exhausted" },
]

describe("LogViewerPro", () => {
  it("filters by level chip", () => {
    render(<LogViewerPro lines={LINES} />)
    fireEvent.click(screen.getByRole("button", { name: /warn/i }))
    expect(screen.queryByText(/retrying request/)).toBeNull()
    expect(screen.getByText("worker connected")).toBeTruthy()
  })

  it("searches lines and reports the level change", () => {
    const onLevelsChange = vi.fn()
    render(<LogViewerPro lines={LINES} onLevelsChange={onLevelsChange} />)
    fireEvent.change(screen.getByLabelText("Search logs"), { target: { value: "retry" } })
    expect(screen.queryByText("worker connected")).toBeNull()
    expect(screen.getByText(/1 \/ 2/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /error/i }))
    expect(onLevelsChange).toHaveBeenCalled()
  })

  it("toggles word wrap", () => {
    const { container } = render(<LogViewerPro lines={LINES} />)
    const body = container.querySelector('[data-slot="log-viewer-pro-body"]')
    expect(body?.getAttribute("data-wrap")).toBeNull()
    const switchEl = container.querySelector('[data-slot="switch"]')
    expect(switchEl).toBeTruthy()
    fireEvent.click(switchEl as Element)
    expect(body?.getAttribute("data-wrap")).toBe("true")
  })

  it("marks the current search match", () => {
    const { container } = render(<LogViewerPro lines={LINES} />)
    fireEvent.change(screen.getByLabelText("Search logs"), { target: { value: "retry" } })
    const current = container.querySelector("[data-current-match]")
    expect(current).toBeTruthy()
    expect(current?.textContent).toContain("retrying request")
    expect(current?.className).toContain("bg-accent/60")
    fireEvent.click(screen.getByRole("button", { name: "Next match" }))
    expect(container.querySelector("[data-current-match]")?.textContent).toContain("retry budget exhausted")
  })

  it("exposes token-only variants", () => {
    expect(logViewerProVariants({ variant: "default" })).toContain("rounded-2xl")
    expect(logViewerProVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("LogViewerProExample", () => {
  it("renders the sample lines", () => {
    render(<Example />)
    expect(screen.getByText(/worker-3 connected/)).toBeTruthy()
  })

  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
