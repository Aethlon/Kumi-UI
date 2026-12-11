import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MediaRow } from "./media-row"
import Example from "./examples/media-row"

describe("media-row", () => {
  it("renders a horizontal row of media cards with arrows", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="media-row"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="media-card"]')).toHaveLength(5)
    expect(screen.getByRole("button", { name: "Scroll media forward" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Scroll media back" })).toBeTruthy()
  })

  it("arrow buttons do not throw in jsdom", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Scroll media forward" }))
  })

  it("plays a single card in the row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Tokens that scale/ }))
    expect(screen.getByText(/Playing — Tokens that scale/)).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<MediaRow items={[]} />)
    expect(screen.getByText("No media yet")).toBeTruthy()
  })

  it("pauses back to the play label on a second press", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Tokens that scale/ }))
    fireEvent.click(screen.getByRole("button", { name: /Pause Tokens that scale/ }))

    expect(screen.getByRole("button", { name: /Play Tokens that scale/ })).toBeTruthy()
    expect(screen.getByText(/Paused — Tokens that scale/)).toBeTruthy()
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("gives the scroll arrows 44px targets with press polish", () => {
      render(<Example />)
      const forward = screen.getByRole("button", { name: "Scroll media forward" })
      expect(forward.className).toContain("min-h-11")
      expect(forward.className).toContain("active:scale-[0.98]")
    })

    it("fires onLongPress after a tile hold without toggling playback", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const onPlayingChange = vi.fn()
      const { container } = render(
        <MediaRow
          items={[{ id: "m1", title: "Clip one" }]}
          onLongPress={onLongPress}
          onPlayingChange={onPlayingChange}
        />,
      )
      const wrapper = container.querySelector('[data-slot="media-row-hold"]')?.parentElement as HTMLElement
      expect(wrapper).toBeTruthy()
      expect(wrapper.className).toContain("active:scale-[0.98]")
      fireEvent.pointerDown(wrapper, { button: 0, clientX: 8, clientY: 8 })
      expect(wrapper.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onLongPress).toHaveBeenCalledWith(expect.objectContaining({ id: "m1" }))
      fireEvent.click(screen.getByRole("button", { name: /Play Clip one/ }))
      expect(onPlayingChange).not.toHaveBeenCalled()
    })

    it("cancels the hold on release and fires it from Shift+F10", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const { container } = render(
        <MediaRow items={[{ id: "m1", title: "Clip one" }]} onLongPress={onLongPress} />,
      )
      const wrapper = container.querySelector('[data-slot="media-row-hold"]')?.parentElement as HTMLElement
      fireEvent.pointerDown(wrapper, { button: 0, clientX: 8, clientY: 8 })
      fireEvent.pointerUp(wrapper)
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()

      fireEvent.keyDown(screen.getByRole("button", { name: /Play Clip one/ }), { key: "F10", shiftKey: true })
      expect(onLongPress).toHaveBeenCalledTimes(1)
    })
  })
})
