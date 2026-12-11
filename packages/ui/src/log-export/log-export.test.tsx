import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as MediaQueryList,
  )
}

import { LogExport } from "./log-export"
import { logExportVariants } from "./log-export.variants"
import Example from "./examples/log-export"

describe("LogExport", () => {
  it("copies the payload and morphs to Copied", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const onCopy = vi.fn()
    render(<LogExport text="line one" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy logs" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith("line one")
    expect(onCopy).toHaveBeenCalledWith("line one")
  })

  it("fires onDownload with text and filename", () => {
    const onDownload = vi.fn()
    render(<LogExport text="line one" filename="worker.log" onDownload={onDownload} />)
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(onDownload).toHaveBeenCalledWith("line one", "worker.log")
  })

  it("disables both actions for an empty payload", () => {
    render(<LogExport text="" />)
    expect(screen.getByRole("button", { name: "Copy logs" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /Download/ })).toHaveProperty("disabled", true)
  })

  it("actions are 44px targets and copied state is on the root", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const { container } = render(<LogExport text="line one" />)
    const root = container.querySelector('[data-slot="log-export"]')
    expect(root?.getAttribute("data-copied")).toBeNull()
    const copy = screen.getByRole("button", { name: "Copy logs" })
    expect(copy.className).toContain("min-h-11")
    fireEvent.click(copy)
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(root?.getAttribute("data-copied")).toBe("true")
  })

  it("exposes token-only variants", () => {
    expect(logExportVariants({ variant: "boxed" })).toContain("border-border/35")
    expect(logExportVariants({ variant: "default" })).toContain("bg-transparent")
  })
})

describe("LogExportExample", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("reports the download filename", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(screen.getByText(/Download started: worker\.log/)).toBeTruthy()
  })

  it("cycles the payload every 2.6s until handed over", () => {
    mockMotionAllowed()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    expect(container.textContent).toContain("worker-3 connected to queue")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(container.textContent).toContain("upstream returned 503")

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as Element)
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(container.textContent).toContain("upstream returned 503")
  })
})
