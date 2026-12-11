import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UploadProgress } from "./upload-progress"

describe("UploadProgress", () => {
  it("renders a labelled progressbar at the clamped value", () => {
    render(<UploadProgress value={42} title="Uploading assets" />)
    const bar = screen.getByRole("progressbar", { name: "Uploading assets" })
    expect(bar.getAttribute("aria-valuenow")).toBe("42")
    expect(screen.getByText("42%")).toBeTruthy()
    expect(screen.getByText("UPLOADING")).toBeTruthy()
  })

  it("clamps values above 100 and derives a complete status", () => {
    const { container } = render(<UploadProgress value={140} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
    expect(screen.getByText("COMPLETE")).toBeTruthy()
    expect(container.querySelector('[data-status="complete"]')).toBeTruthy()
  })

  it("calls onCancel and hides cancel once complete", () => {
    const onCancel = vi.fn()
    const { rerender } = render(<UploadProgress value={10} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel upload" }))
    expect(onCancel).toHaveBeenCalledTimes(1)

    rerender(<UploadProgress value={100} onCancel={onCancel} />)
    expect(screen.queryByRole("button", { name: "Cancel upload" })).toBeNull()
  })

  it("respects an explicit error status", () => {
    render(<UploadProgress value={63} status="error" />)
    expect(screen.getByText("FAILED")).toBeTruthy()
    expect(screen.getByText("63%")).toBeTruthy()
  })

  it("tracks value changes on the progressbar and readout", () => {
    const { rerender } = render(<UploadProgress value={10} title="Uploading assets" />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("10")

    rerender(<UploadProgress value={80} title="Uploading assets" />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("80")
    expect(screen.getByText("80%")).toBeTruthy()
  })

  it("announces paused with a printed word and keeps Cancel; error hides Cancel", () => {
    const onCancel = vi.fn()
    const { container, rerender } = render(
      <UploadProgress value={35} status="paused" onCancel={onCancel} />,
    )
    expect(screen.getByText("PAUSED")).toBeTruthy()
    expect(container.querySelector('[data-status="paused"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Cancel upload" })).toBeTruthy()

    rerender(<UploadProgress value={35} status="error" onCancel={onCancel} />)
    expect(screen.queryByRole("button", { name: "Cancel upload" })).toBeNull()
    expect(screen.getByText("FAILED")).toBeTruthy()
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    function allowMotion() {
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

    it("draws the complete check (stroke-dashoffset) when the upload finishes", () => {
      vi.useFakeTimers()
      const { container } = render(<UploadProgress value={100} />)
      const check = container.querySelector('[data-slot="upload-progress-check"]') as SVGSVGElement
      expect(check).toBeTruthy()
      expect(check.getAttribute("data-drawn")).toBeNull()
      const path = check.querySelector("path") as SVGPathElement
      expect(path.style.transition).toContain("stroke-dashoffset 250ms")
      act(() => {
        vi.advanceTimersByTime(16)
      })
      expect(check.getAttribute("data-drawn")).toBe("true")
      expect(screen.getByText("COMPLETE")).toBeTruthy()
    })

    it("shakes exactly once when the upload enters the error state", () => {
      allowMotion()
      vi.useFakeTimers()
      const { container, rerender } = render(<UploadProgress value={40} status="uploading" />)
      const root = container.querySelector('[data-slot="upload-progress"]') as HTMLElement
      expect(root.getAttribute("data-shaking")).toBeNull()

      rerender(<UploadProgress value={63} status="error" />)
      expect(root.getAttribute("data-shaking")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(50)
      })
      expect(root.style.transform).toBe("translateX(3px)")
      act(() => {
        vi.advanceTimersByTime(150)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
      expect(root.style.transform).toBe("")
    })

    it("pops the status badge on change and gives Cancel a 44px press-polished target", () => {
      const onCancel = vi.fn()
      const { container } = render(<UploadProgress value={10} status="paused" onCancel={onCancel} />)
      expect(container.querySelector('[data-slot="upload-progress"] .s02-pop-in')?.textContent).toContain("PAUSED")
      const cancel = screen.getByRole("button", { name: "Cancel upload" })
      expect(cancel.className).toContain("min-h-11")
      expect(cancel.className).toContain("active:scale-[0.98]")
    })
  })
})
