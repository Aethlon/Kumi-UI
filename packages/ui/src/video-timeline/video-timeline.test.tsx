import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VideoTimeline } from "./video-timeline"
import Example from "./examples/video-timeline"

/** Mirrors the component's ruler clock (mm:ss, floored) for assertions. */
function formatVideoTime(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds))
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}
import type { VideoTimelineTrack } from "./video-timeline.types"
import { videoTimelineClipVariants, videoTimelineVariants } from "./video-timeline.variants"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

const TRACKS: VideoTimelineTrack[] = [
  {
    id: "v1",
    label: "V1 · Video",
    kind: "video",
    clips: [
      { id: "hook", label: "Hook — crane", start: 0, end: 8, tone: "sky", kind: "video" },
      { id: "interview", label: "Interview A", start: 8, end: 18, tone: "brand", kind: "video" },
      { id: "broll", label: "B-roll harbour", start: 18, end: 27, tone: "emerald", kind: "video" },
      { id: "outro", label: "Outro sting", start: 27, end: 36, tone: "orange", kind: "video" },
    ],
  },
  {
    id: "a1",
    label: "A1 · Audio",
    kind: "audio",
    clips: [
      { id: "dialogue", label: "Dialogue", start: 0, end: 18, tone: "amber", kind: "audio" },
      { id: "music-bed", label: "Music bed", start: 18, end: 36, tone: "rose", kind: "audio" },
    ],
  },
]

function tickLabels(container: HTMLElement): number {
  return container.querySelectorAll("[data-tick-label]").length
}

/**
 * Base UI sliders expose a native range input inside each thumb; query it by
 * the root aria-label the component passes through, falling back to DOM order
 * (scrub, in point, out point) when a label is not forwarded.
 */
function rangeInput(container: HTMLElement, label: string, index: number): HTMLElement {
  return (container.querySelector(`input[type="range"][aria-label="${label}"]`) ??
    container.querySelectorAll('input[type="range"]')[index]) as HTMLElement
}

describe("VideoTimeline", () => {
  it("renders ruler ticks, stacked tracks and clips on token surfaces", () => {
    const { container } = render(<VideoTimeline title="Launch cut" tracks={TRACKS} />)

    expect(container.querySelector('[data-slot="video-timeline"]')).toBeTruthy()
    expect(screen.getByText("Launch cut")).toBeTruthy()
    // Track label also appears as the selected clip's inspector badge.
    expect(screen.getAllByText("V1 · Video").length).toBeGreaterThan(0)
    expect(screen.getAllByText("A1 · Audio").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: /Interview A/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Music bed/ })).toBeTruthy()
    // 36s at zoom 1 labels every 5s: 0,5,...,35
    expect(tickLabels(container)).toBe(8)
    expect(container.querySelector('[data-slot="video-timeline-time"]')?.textContent).toContain("00:36")
    // Default selection is the first clip; its inspector is open.
    expect(container.querySelector('[data-slot="video-timeline-inspector"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="video-timeline-inspector"]')?.className,
    ).toContain("s02-dialog-in")
    expect(container.querySelector('[data-slot="video-timeline-scroll"]')?.className).toContain(
      "overscroll-x-contain",
    )
    expect(screen.getByRole("button", { name: "Play" }).className).toContain("min-h-11")
    expect(screen.getAllByText("Hook — crane").length).toBeGreaterThan(0)
  })

  it("selecting a clip presses it, opens its inspector and reports the clip", () => {
    const onClipSelect = vi.fn()
    const { container } = render(<VideoTimeline tracks={TRACKS} onClipSelect={onClipSelect} />)

    fireEvent.click(screen.getByRole("button", { name: /B-roll harbour/ }))

    const clip = screen.getByRole("button", { name: /B-roll harbour/ })
    expect(clip.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-handle="in"]')).toBeTruthy()
    expect(container.querySelector('[data-handle="out"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="video-timeline-range"]')?.textContent).toContain(
      "in 00:18 · out 00:27",
    )
    expect(onClipSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: "broll", start: 18, end: 27 }),
    )
  })

  it("scrubs the playhead from the ruler drag", () => {
    const onPlayheadChange = vi.fn()
    const { container } = render(<VideoTimeline tracks={TRACKS} onPlayheadChange={onPlayheadChange} />)

    const ruler = container.querySelector('[data-slot="video-timeline-ruler"]') as HTMLElement
    const content = ruler.parentElement as HTMLElement
    vi.spyOn(content, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      width: 936,
      height: 200,
      right: 936,
      bottom: 200,
      toJSON: () => ({}),
    } as DOMRect)

    fireEvent.pointerDown(ruler, { clientX: 468, pointerId: 1 })
    fireEvent.pointerMove(ruler, { clientX: 702, pointerId: 1 })
    fireEvent.pointerUp(ruler, { clientX: 702, pointerId: 1 })

    const times = onPlayheadChange.mock.calls.map((call) => call[0] as number)
    expect(times.length).toBeGreaterThanOrEqual(2)
    expect(times[0]).toBeCloseTo(18, 0)
    expect(times[times.length - 1]).toBeCloseTo(27, 0)
    expect(container.querySelector('[data-slot="video-timeline-time"]')?.textContent).toContain("00:27")
  })

  it("scrubs with the slider keyboard when the thumb is focused", () => {
    const onPlayheadChange = vi.fn()
    const { container } = render(
      <VideoTimeline tracks={TRACKS} defaultPlayheadTime={4} onPlayheadChange={onPlayheadChange} />,
    )

    const thumb = rangeInput(container, "Scrub playhead", 0)
    thumb.focus()
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    fireEvent.keyDown(thumb, { key: "ArrowRight" })

    expect(onPlayheadChange).toHaveBeenCalled()
    const last = onPlayheadChange.mock.calls.at(-1)?.[0] as number
    expect(last).toBeGreaterThan(4)
  })

  it("play advances the playhead and pause stops it", () => {
    vi.useFakeTimers()
    const { container } = render(<VideoTimeline tracks={TRACKS} defaultPlayheadTime={0} />)

    fireEvent.click(screen.getByRole("button", { name: "Play" }))
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy()
    expect(screen.getByText("Playing")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(container.querySelector('[data-slot="video-timeline-time"]')?.textContent).not.toContain("00:00.0")

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(screen.getByRole("button", { name: "Play" })).toBeTruthy()
  })

  it("zoom buttons change the zoom readout and tick density", () => {
    const { container } = render(<VideoTimeline tracks={TRACKS} />)
    const before = tickLabels(container)

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }))

    expect(container.querySelector('[data-slot="video-timeline-zoom"]')?.textContent).toBe("150%")
    expect(tickLabels(container)).toBeGreaterThan(before)
    // 36s at 2s spacing: 0,2,...,36
    expect(tickLabels(container)).toBe(19)

    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }))
    expect(container.querySelector('[data-slot="video-timeline-zoom"]')?.textContent).toBe("100%")
    expect(tickLabels(container)).toBe(before)
  })

  it("trims the selected clip from the out-point slider", () => {
    const onTrim = vi.fn()
    const { container } = render(
      <VideoTimeline tracks={TRACKS} defaultSelectedClipId="hook" onTrim={onTrim} />,
    )

    const thumb = rangeInput(container, "Out point for Hook — crane", 2)
    thumb.focus()
    fireEvent.keyDown(thumb, { key: "ArrowRight" })

    expect(onTrim).toHaveBeenCalled()
    const [clipId, inPoint, outPoint] = onTrim.mock.calls.at(-1) as [string, number, number]
    expect(clipId).toBe("hook")
    expect(inPoint).toBe(0)
    expect(outPoint).toBeGreaterThan(8)
    expect(
      container.querySelector('[data-slot="video-timeline-range"]')?.textContent,
    ).toContain(`out ${formatVideoTime(outPoint)}`)
  })

  it("renders an empty state without tracks", () => {
    const { container } = render(<VideoTimeline title="Untitled" tracks={[]} duration={30} />)
    expect(screen.getByText("No clips on the timeline yet.")).toBeTruthy()
    expect(container.querySelector('[data-slot="video-timeline-inspector"]')).toBeFalsy()
    expect(screen.getByText("Select a clip to trim its in and out points.")).toBeTruthy()
  })

  it("renders the example in the reduced-motion static state and hands over on press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    expect(shell.getAttribute("data-autoplay")).toBe("static")
    expect(container.querySelector('[data-slot="video-timeline"]')).toBeTruthy()

    fireEvent.pointerDown(shell)
    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps variant maps on semantic tokens with hairline borders", () => {
    const root = videoTimelineVariants({ variant: "default", size: "md" })
    expect(root).toContain("rounded-2xl")
    expect(root).toContain("border-border/35")
    expect(root).toContain("bg-card")
    expect(root).not.toContain("font-bold")

    const clip = videoTimelineClipVariants({ tone: "sky", selected: true })
    expect(clip).toContain("bg-rx-sky/15")
    expect(clip).toContain("ring-foreground/70")
    expect(clip).not.toContain("font-bold")
  })
})
