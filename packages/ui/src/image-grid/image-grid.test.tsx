import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ImageGrid } from "./image-grid"
import Example from "./examples/image-grid"

const IMAGES = [
  { id: "a", src: "https://picsum.photos/seed/kumi-a/320/320", alt: "Candidate A", caption: "A" },
  { id: "b", src: "https://picsum.photos/seed/kumi-b/320/320", alt: "Candidate B", caption: "B" },
]

describe("image-grid", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-grid"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: /Dune ridge generated plate/ })).toBeTruthy()
  })

  it("toggles selection and updates the selected count", () => {
    render(<ImageGrid images={IMAGES} />)
    expect(screen.getByText("0 selected")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Candidate A" }))
    expect(screen.getByText("1 selected")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Candidate A, selected/ }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("keeps a single selection when multiple is false", () => {
    render(<ImageGrid images={IMAGES} multiple={false} />)
    fireEvent.click(screen.getByRole("button", { name: "Candidate A" }))
    fireEvent.click(screen.getByRole("button", { name: "Candidate B" }))
    expect(screen.getByText("1 selected")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: /Candidate B, selected/ }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("staggers tiles in once on mount", () => {
      render(<ImageGrid images={IMAGES} />)
      expect(screen.getByRole("group", { name: "Image grid" }).className).toContain("s02-list-in")
    })

    it("pops the selection check and animates the selected count", () => {
      const { container } = render(<ImageGrid images={IMAGES} />)
      fireEvent.click(screen.getByRole("button", { name: "Candidate A" }))
      expect(container.querySelector(".s02-check-pop")).toBeTruthy()
      expect(container.querySelector(".s02-pop-in")?.textContent).toBe("1")
    })

    it("applies press polish to tiles and a 44px Clear target", () => {
      render(<ImageGrid images={IMAGES} defaultSelectedIds={["a"]} />)
      const tile = screen.getByRole("button", { name: /Candidate A/ })
      expect(tile.className).toContain("active:scale-[0.98]")
      expect(tile.className).toContain("duration-[120ms]")
      expect(screen.getByRole("button", { name: "Clear" }).className).toContain("min-h-11")
    })

    it("fires onLongPress after a hold without toggling, and on Shift+F10", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const onSelectionChange = vi.fn()
      render(<ImageGrid images={IMAGES} onLongPress={onLongPress} onSelectionChange={onSelectionChange} />)
      const tile = screen.getByRole("button", { name: "Candidate A" })
      fireEvent.pointerDown(tile, { button: 0, clientX: 8, clientY: 8 })
      expect(tile.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onLongPress).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
      fireEvent.click(tile)
      expect(onSelectionChange).not.toHaveBeenCalled()

      fireEvent.keyDown(tile, { key: "F10", shiftKey: true })
      expect(onLongPress).toHaveBeenCalledTimes(2)
    })

    it("cancels the hold on release before the threshold", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      render(<ImageGrid images={IMAGES} onLongPress={onLongPress} />)
      const tile = screen.getByRole("button", { name: "Candidate A" })
      fireEvent.pointerDown(tile, { button: 0, clientX: 8, clientY: 8 })
      fireEvent.pointerUp(tile)
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()
    })
  })
})
