import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ImageCarousel } from "./image-carousel"
import Example from "./examples/image-carousel"

const IMAGES = [
  { src: "https://picsum.photos/seed/kumi-one/640/360", alt: "Slide one", caption: "One" },
  { src: "https://picsum.photos/seed/kumi-two/640/360", alt: "Slide two", caption: "Two" },
]

describe("image-carousel", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-carousel"]')).toBeTruthy()
    expect(screen.getByText("Opening frame — dawn pass")).toBeTruthy()
  })

  it("advances with the next arrow and dots", () => {
    render(<ImageCarousel images={IMAGES} />)
    expect(screen.getByText("1 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    expect(screen.getByText("2 / 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: "Go to slide 1" }))
    expect(screen.getByText("1 / 2")).toBeTruthy()
  })

  it("wraps a negative controlled index to the last slide", () => {
    render(<ImageCarousel images={IMAGES} index={-1} />)
    expect(screen.getByText("2 / 2")).toBeTruthy()
  })

  it("responds to arrow keys on the region", () => {
    render(<ImageCarousel images={IMAGES} />)
    const region = screen.getByRole("region", { name: "Image carousel" })
    fireEvent.keyDown(region, { key: "ArrowRight" })
    expect(screen.getByText("2 / 2")).toBeTruthy()
    fireEvent.keyDown(region, { key: "ArrowLeft" })
    expect(screen.getByText("1 / 2")).toBeTruthy()
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("gives arrows, dots and play a 44px touch target with press polish", () => {
      render(<ImageCarousel images={IMAGES} autoplayMs={3200} />)
      const next = screen.getByRole("button", { name: "Next slide" })
      expect(next.className).toContain("min-h-11")
      expect(next.className).toContain("active:scale-[0.98]")
      expect(screen.getByRole("tab", { name: "Go to slide 1" }).className).toContain("min-h-11")
      expect(screen.getByRole("button", { name: "Pause autoplay" }).className).toContain("min-h-11")
    })

    it("swipes to the next slide past the threshold, tracking 1:1 while dragging", () => {
      const { container } = render(<ImageCarousel images={IMAGES} />)
      const viewport = container.querySelector('[data-slot="image-carousel-viewport"]') as HTMLElement
      expect(viewport).toBeTruthy()
      fireEvent.pointerDown(viewport, { button: 0, clientX: 200, clientY: 10 })
      fireEvent.pointerMove(viewport, { clientX: 80, clientY: 10 })
      expect(viewport.getAttribute("data-drag-x")).toBe("-120")
      expect(screen.getByText("1 / 2")).toBeTruthy()
      fireEvent.pointerUp(viewport, { clientX: 80, clientY: 10 })
      expect(screen.getByText("2 / 2")).toBeTruthy()
      expect(viewport.getAttribute("data-drag-x")).toBeNull()
    })

    it("snaps back below the swipe threshold and ignores vertical drags", () => {
      const { container } = render(<ImageCarousel images={IMAGES} />)
      const viewport = container.querySelector('[data-slot="image-carousel-viewport"]') as HTMLElement
      fireEvent.pointerDown(viewport, { button: 0, clientX: 200, clientY: 10 })
      fireEvent.pointerMove(viewport, { clientX: 180, clientY: 12 })
      fireEvent.pointerUp(viewport, { clientX: 180, clientY: 12 })
      expect(screen.getByText("1 / 2")).toBeTruthy()

      fireEvent.pointerDown(viewport, { button: 0, clientX: 200, clientY: 10 })
      fireEvent.pointerMove(viewport, { clientX: 170, clientY: 90 })
      expect(viewport.getAttribute("data-drag-x")).toBeNull()
      fireEvent.pointerUp(viewport, { clientX: 170, clientY: 90 })
      expect(screen.getByText("1 / 2")).toBeTruthy()
    })

    it("pauses autoplay on a slide hold (visible button + Shift+F10 stay equivalent)", () => {
      vi.useFakeTimers()
      const { container } = render(<ImageCarousel images={IMAGES} autoplayMs={3200} />)
      const viewport = container.querySelector('[data-slot="image-carousel-viewport"]') as HTMLElement
      expect(screen.getByRole("button", { name: "Pause autoplay" }).getAttribute("aria-pressed")).toBe("true")
      fireEvent.pointerDown(viewport, { button: 0, clientX: 10, clientY: 10 })
      expect(viewport.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(screen.getByRole("button", { name: "Play autoplay" }).getAttribute("aria-pressed")).toBe("false")
      fireEvent.pointerUp(viewport, { clientX: 10, clientY: 10 })

      const region = screen.getByRole("region", { name: "Image carousel" })
      fireEvent.keyDown(region, { key: "F10", shiftKey: true })
      expect(screen.getByRole("button", { name: "Pause autoplay" }).getAttribute("aria-pressed")).toBe("true")
    })
  })
})
