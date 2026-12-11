import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UploadQueue } from "./upload-queue"

describe("UploadQueue", () => {
  it("renders per-file progress with a labelled progressbar", () => {
    render(
      <UploadQueue
        items={[{ id: "1", name: "hero.png", size: 819_200, progress: 62, status: "uploading" }]}
      />,
    )
    expect(screen.getByText("hero.png")).toBeTruthy()
    expect(screen.getByText(/800 KB/)).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Upload progress for hero.png" }).getAttribute("aria-valuenow")).toBe("62")
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("UPLOADING")).toBeTruthy()
  })

  it("wires remove, cancel and retry actions to their handlers", () => {
    const onRemove = vi.fn()
    const onCancel = vi.fn()
    const onRetry = vi.fn()
    render(
      <UploadQueue
        items={[
          { id: "1", name: "a.png", progress: 40, status: "uploading" },
          { id: "2", name: "b.pdf", progress: 100, status: "complete" },
          { id: "3", name: "c.zip", status: "error", error: "Network lost" },
        ]}
        onRemove={onRemove}
        onCancel={onCancel}
        onRetry={onRetry}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Cancel upload of a.png" }))
    fireEvent.click(screen.getByRole("button", { name: "Remove b.pdf from queue" }))
    fireEvent.click(screen.getByRole("button", { name: "Retry upload of c.zip" }))
    expect(onCancel).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }))
    expect(onRemove).toHaveBeenCalledWith(expect.objectContaining({ id: "2" }))
    expect(onRetry).toHaveBeenCalledWith(expect.objectContaining({ id: "3" }))
    expect(screen.getByText(/Network lost/)).toBeTruthy()
  })

  it("shows an empty state when there are no items", () => {
    render(<UploadQueue items={[]} emptyLabel="Nothing queued." />)
    expect(screen.getByText("Nothing queued.")).toBeTruthy()
  })

  it("labels queued and paused rows in words, with the bar only while transferring", () => {
    render(
      <UploadQueue
        items={[
          { id: "1", name: "waiting.zip", progress: 0, status: "queued" },
          { id: "2", name: "held.zip", progress: 45, status: "paused" },
        ]}
      />,
    )
    expect(screen.getByText("QUEUED")).toBeTruthy()
    expect(screen.getByText("PAUSED")).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "Upload progress for waiting.zip" }).getAttribute("aria-valuenow")).toBe("0")
    expect(screen.getByRole("progressbar", { name: "Upload progress for held.zip" }).getAttribute("aria-valuenow")).toBe("45")
  })

  it("derives complete status from full progress", () => {
    const { container } = render(<UploadQueue items={[{ id: "9", name: "done.txt", progress: 100 }]} />)
    expect(screen.getByText("COMPLETE")).toBeTruthy()
    expect(container.querySelector('[data-status="complete"]')).toBeTruthy()
    expect(screen.queryByRole("progressbar")).toBeNull()
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    function allowMotion() {
      // tests/setup.ts reports reduced-motion as matching; the shake is
      // (correctly) skipped under it, so opt into motion for this suite.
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

    it("pops the complete check and keys the status badge by status", () => {
      const { container } = render(
        <UploadQueue items={[{ id: "9", name: "done.txt", progress: 100, status: "complete" }]} />,
      )
      expect(container.querySelector(".s02-check-pop")).toBeTruthy()
      const badge = container.querySelector('[data-slot="upload-queue-item"] .s02-pop-in')
      expect(badge?.textContent).toContain("COMPLETE")
    })

    it("shakes an errored row exactly once, then settles", () => {
      allowMotion()
      vi.useFakeTimers()
      const { container } = render(
        <UploadQueue items={[{ id: "3", name: "c.zip", status: "error", error: "Network lost" }]} />,
      )
      const row = container.querySelector('[data-slot="upload-queue-item"]') as HTMLElement
      expect(row.getAttribute("data-shaking")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(row.getAttribute("data-shaking")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(row.getAttribute("data-shaking")).toBeNull()
    })

    it("reveals row actions on a long press without removing or cancelling", () => {
      vi.useFakeTimers()
      const onRemove = vi.fn()
      const onCancel = vi.fn()
      const { container } = render(
        <UploadQueue
          items={[{ id: "1", name: "a.png", progress: 40, status: "uploading" }]}
          onRemove={onRemove}
          onCancel={onCancel}
        />,
      )
      const row = container.querySelector('[data-slot="upload-queue-item"]') as HTMLElement
      fireEvent.pointerDown(row, { button: 0, clientX: 8, clientY: 8 })
      expect(row.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(row.getAttribute("data-revealed")).toBe("true")
      expect(screen.getByText(/Actions ready/)).toBeTruthy()
      expect(onRemove).not.toHaveBeenCalled()
      expect(onCancel).not.toHaveBeenCalled()

      fireEvent.keyDown(screen.getByRole("button", { name: "Cancel upload of a.png" }), { key: "Escape" })
      expect(row.getAttribute("data-revealed")).toBeNull()
    })

    it("reveals from Shift+F10 and cancels the hold on drift", () => {
      vi.useFakeTimers()
      const onRemove = vi.fn()
      const { container } = render(
        <UploadQueue items={[{ id: "2", name: "b.pdf", progress: 100, status: "complete" }]} onRemove={onRemove} />,
      )
      const row = container.querySelector('[data-slot="upload-queue-item"]') as HTMLElement
      fireEvent.pointerDown(row, { button: 0, clientX: 8, clientY: 8 })
      fireEvent.pointerMove(row, { clientX: 30, clientY: 8 })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(row.getAttribute("data-revealed")).toBeNull()

      fireEvent.keyDown(screen.getByRole("button", { name: "Remove b.pdf from queue" }), {
        key: "F10",
        shiftKey: true,
      })
      expect(row.getAttribute("data-revealed")).toBe("true")
      expect(container.querySelector('[data-slot="upload-queue-revealed-hint"]')?.className).toContain("s02-pop-in")
      expect(onRemove).not.toHaveBeenCalled()
    })

    it("gives row actions 44px targets with press polish", () => {
      render(<UploadQueue items={[{ id: "2", name: "b.pdf", progress: 100, status: "complete" }]} onRemove={() => {}} />)
      const remove = screen.getByRole("button", { name: "Remove b.pdf from queue" })
      expect(remove.className).toContain("min-h-11")
      expect(remove.className).toContain("active:scale-[0.98]")
    })
  })
})
