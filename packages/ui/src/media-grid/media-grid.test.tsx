import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MediaGrid } from "./media-grid"
import Example from "./examples/media-grid"

describe("media-grid", () => {
  it("renders a grid of media cards", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="media-grid"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="media-card"]')).toHaveLength(4)
    expect(screen.getByText("Latest uploads")).toBeTruthy()
  })

  it("plays one card at a time", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Play Relay topology/ }))
    expect(screen.getByText(/Playing — Relay topology/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Play Matte surfaces/ }))
    expect(screen.getByRole("button", { name: /Pause Matte surfaces/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Play Relay topology/ })).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<MediaGrid items={[]} />)
    expect(screen.getByText("No media yet")).toBeTruthy()
  })

  it("staggers tiles in on mount and counts the playing card in words", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="media-grid"] .s02-list-in')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Play Relay topology/ }))
    expect(screen.getByText("1 playing")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Pause Relay topology/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Play Matte surfaces/ })).toBeTruthy()
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("fires onLongPress after a tile hold without toggling playback", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const onPlayingChange = vi.fn()
      const { container } = render(
        <MediaGrid
          items={[{ id: "m1", title: "Clip one" }]}
          onLongPress={onLongPress}
          onPlayingChange={onPlayingChange}
        />,
      )
      const wrapper = container.querySelector('[data-slot="media-grid-hold"]')?.parentElement as HTMLElement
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

    it("cancels the hold on drift and animates the playing badge", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const { container } = render(
        <MediaGrid items={[{ id: "m1", title: "Clip one" }]} onLongPress={onLongPress} />,
      )
      const wrapper = container.querySelector('[data-slot="media-grid-hold"]')?.parentElement as HTMLElement
      fireEvent.pointerDown(wrapper, { button: 0, clientX: 8, clientY: 8 })
      fireEvent.pointerMove(wrapper, { clientX: 28, clientY: 8 })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()

      fireEvent.click(screen.getByRole("button", { name: /Play Clip one/ }))
      expect(container.querySelector('[data-slot="media-grid"] .s02-pop-in')?.textContent).toBe("1 playing")
    })

    it("fires onLongPress from Shift+F10 on the focused play button", () => {
      const onLongPress = vi.fn()
      render(<MediaGrid items={[{ id: "m1", title: "Clip one" }]} onLongPress={onLongPress} />)
      const play = screen.getByRole("button", { name: /Play Clip one/ })
      fireEvent.keyDown(play, { key: "F10", shiftKey: true })
      expect(onLongPress).toHaveBeenCalledWith(expect.objectContaining({ id: "m1" }))
    })
  })
})
