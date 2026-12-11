import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GalleryView } from "./gallery-view"
import { galleryViewVariants } from "./gallery-view.variants"
import Example from "./examples/gallery-view"

const ITEMS = [
  { id: "g1", title: "Harbor at dawn", caption: "East pier", meta: "IMG_204", tone: "sky" as const },
  { id: "g2", title: "Greenhouse rows", meta: "IMG_211", src: "https://example.com/greenhouse.jpg", alt: "Rows of plants" },
]

describe("GalleryView", () => {
  it("renders tiles with captions, meta and image alt", () => {
    render(<GalleryView items={ITEMS} />)
    expect(screen.getByText("Harbor at dawn")).toBeTruthy()
    expect(screen.getByText("East pier")).toBeTruthy()
    expect(screen.getByText("IMG_204")).toBeTruthy()
    expect(screen.getByAltText("Rows of plants")).toBeTruthy()
  })

  it("reports selection from the thumbnail button", () => {
    const onSelect = vi.fn()
    render(<GalleryView items={ITEMS} selectedId="g1" onSelect={onSelect} />)
    const tile = screen.getByRole("button", { name: "View Harbor at dawn" })
    expect(tile.getAttribute("aria-current")).toBe("true")
    const figure = tile.closest("figure")
    expect(figure?.getAttribute("data-selected")).toBe("true")
    expect(figure?.querySelector(".s02-check-pop")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "View Greenhouse rows" }))
    expect(onSelect).toHaveBeenCalledWith("g2", expect.objectContaining({ title: "Greenhouse rows" }))
  })

  it("renders the empty state", () => {
    render(<GalleryView />)
    expect(screen.getByText("No media yet")).toBeTruthy()
  })

  it("exposes size variants", () => {
    expect(galleryViewVariants({ size: "lg" })).toContain("lg:[&_[data-gallery-grid]]:grid-cols-4")
  })

  it("example readout follows clicks and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    expect(screen.getByText(/SELECTED \/ GREENHOUSE ROWS/)).toBeTruthy()
    const depot = screen.getByRole("button", { name: "View Night depot" })
    fireEvent.pointerDown(depot)
    fireEvent.click(depot)
    expect(screen.getByText(/SELECTED \/ NIGHT DEPOT/)).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
