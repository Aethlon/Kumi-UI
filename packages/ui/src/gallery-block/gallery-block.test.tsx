import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GalleryBlock } from "./gallery-block"
import type { GalleryBlockItem } from "./gallery-block.types"
import Example from "./examples/gallery-block"

const ITEMS: readonly GalleryBlockItem[] = [
  {
    id: "ridge",
    title: "Ridge line",
    caption: "Wide plate over the north ridge",
    meta: "SEED 11",
    kind: "Photo",
    aspect: "wide",
    src: "https://picsum.photos/seed/kumi-gallery-test-ridge/960/540",
  },
  {
    id: "harbour",
    title: "Harbour study",
    caption: "Vertical study, morning light",
    meta: "SEED 23",
    kind: "Study",
    aspect: "portrait",
    src: "https://picsum.photos/seed/kumi-gallery-test-harbour/600/800",
  },
  {
    id: "pending",
    title: "Unrendered plate",
    caption: "Queued — thumb not rendered yet",
    meta: "SEED 71",
    kind: "Plate",
    aspect: "tall",
  },
]

describe("GalleryBlock", () => {
  it("renders the heading, counter and every piece as a tile button", () => {
    render(
      <GalleryBlock
        eyebrow="Selected work"
        title="Field gallery"
        description="Hover or tab to a piece for its caption."
        items={ITEMS}
      />,
    )

    expect(screen.getByRole("heading", { level: 2, name: "Field gallery" })).toBeTruthy()
    expect(screen.getByText("Selected work")).toBeTruthy()
    expect(screen.getByText("3 pieces")).toBeTruthy()
    expect(
      screen.getByRole("button", {
        name: "Ridge line, Wide plate over the north ridge, Photo, SEED 11",
      }),
    ).toBeTruthy()
    expect(screen.getByRole("button", { name: /Harbour study/ })).toBeTruthy()
  })

  it("exposes data-slots for the section, grid, items, tiles and captions", () => {
    const { container } = render(<GalleryBlock title="Field gallery" items={ITEMS} />)

    expect(container.querySelector('[data-slot="gallery-block"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="gallery-block-item"]')).toHaveLength(3)
    expect(container.querySelectorAll('[data-slot="gallery-block-tile"]')).toHaveLength(3)
    expect(container.querySelectorAll('[data-slot="gallery-block-caption"]')).toHaveLength(3)
    expect(container.querySelectorAll('[data-slot="gallery-block-media"]')).toHaveLength(3)
  })

  it("labels the section by its heading", () => {
    render(<GalleryBlock title="Field gallery" items={ITEMS} />)
    const section = screen.getByRole("heading", { level: 2 }).closest("section") as HTMLElement
    const heading = screen.getByRole("heading", { level: 2 })

    expect(section.getAttribute("aria-labelledby")).toBe(heading.id)
    expect(heading.id).toBeTruthy()
  })

  it("defaults to masonry with 2 columns on mobile and 3 from sm up", () => {
    const { container } = render(<GalleryBlock items={ITEMS} />)
    const grid = container.querySelector('[data-slot="gallery-block-grid"]')

    expect(grid?.className).toContain("columns-2")
    expect(grid?.className).toContain("sm:columns-3")
    expect(container.querySelector('[data-slot="gallery-block-item"]')?.className).toContain(
      "break-inside-avoid",
    )
  })

  it.each([
    ["grid", "2", "lg:grid-cols-2", false],
    ["grid", "3", "sm:grid-cols-3", false],
    ["grid", "4", "lg:grid-cols-4", false],
    ["masonry", "2", "columns-2", true],
    ["masonry", "4", "lg:columns-4", true],
  ] as const)("applies layout=%s columns=%s", (layout, columns, expected, isMasonry) => {
    const { container } = render(<GalleryBlock items={ITEMS} layout={layout} columns={columns} />)
    const grid = container.querySelector('[data-slot="gallery-block-grid"]')

    expect(grid?.className).toContain(expected)
    if (isMasonry) {
      expect(grid?.className).toContain("columns-2")
    } else {
      expect(grid?.className).toContain("grid-cols-2")
    }
  })

  it("reveals captions on hover/focus with an eased opacity transition", () => {
    const { container } = render(<GalleryBlock items={ITEMS} />)
    const caption = container.querySelector('[data-slot="gallery-block-caption"]')

    expect(caption?.className).toContain("opacity-0")
    expect(caption?.className).toContain("group-hover:opacity-100")
    expect(caption?.className).toContain("group-focus-within:opacity-100")
    expect(caption?.className).toContain("ease-[var(--ease-snappy)]")
    expect(caption?.className).toContain("motion-reduce:transition-none")
    expect(caption?.className).toContain("bg-card/95")
    expect(caption?.className).not.toContain("backdrop-blur")
  })

  it("keeps tiles keyboard-focusable with a visible focus ring class", () => {
    render(<GalleryBlock items={ITEMS} />)
    const tile = screen.getByRole("button", { name: /Ridge line/ })

    tile.focus()
    expect(document.activeElement).toBe(tile)
    expect(tile.className).toContain("focus-visible:ring-3")
    expect(tile.className).toContain("focus-visible:ring-ring/50")
    expect(tile.className).toContain("rounded-lg")
    expect(tile.className).toContain("border-border/35")
  })

  it("toggles uncontrolled selection and reports it via onSelectedIdChange", () => {
    const onSelectedIdChange = vi.fn()
    render(<GalleryBlock items={ITEMS} onSelectedIdChange={onSelectedIdChange} />)

    const tile = screen.getByRole("button", { name: /Ridge line/ })
    expect(tile.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(tile)
    expect(onSelectedIdChange).toHaveBeenCalledWith("ridge", ITEMS[0])
    const selected = screen.getByRole("button", { name: /Ridge line.*selected/ })
    expect(selected.getAttribute("aria-pressed")).toBe("true")
    // The caption pins open while selected.
    expect(
      selected.querySelector('[data-slot="gallery-block-caption"]')?.className,
    ).toContain("opacity-100")
    expect(selected.querySelector('[data-slot="gallery-block-check"]')).toBeTruthy()

    fireEvent.click(selected)
    expect(onSelectedIdChange).toHaveBeenLastCalledWith(null, null)
    expect(screen.getByRole("button", { name: /Ridge line/ }).getAttribute("aria-pressed")).toBe(
      "false",
    )
  })

  it("respects a controlled selectedId", () => {
    render(<GalleryBlock items={ITEMS} selectedId="harbour" />)

    expect(screen.getByRole("button", { name: /Harbour study.*selected/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(screen.getByRole("button", { name: /Ridge line/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("falls back to a matte placeholder when a thumb src is missing", () => {
    const { container } = render(<GalleryBlock items={ITEMS} />)
    const tile = screen.getByRole("button", { name: /Unrendered plate/ })
    const media = tile.querySelector('[data-slot="gallery-block-media"]')

    expect(media?.className).toContain("bg-muted")
    expect(media?.className).toContain("aspect-[3/5]")
    expect(media?.querySelector("svg")).toBeTruthy()
    expect(container.querySelectorAll("img")).toHaveLength(2)
  })

  it("renders the quiet empty well with no pieces", () => {
    const { container } = render(<GalleryBlock title="Nothing here yet" items={[]} />)

    expect(screen.getByText("No pieces in this gallery yet")).toBeTruthy()
    expect(container.querySelector('[data-slot="gallery-block-empty"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="gallery-block-grid"]')).toBeNull()
  })
})

describe("GalleryBlockExample", () => {
  it("renders its canonical example with the masonry wall", () => {
    const { container } = render(<Example />)
    const grid = container.querySelector('[data-slot="gallery-block-grid"]')

    expect(screen.getByRole("heading", { level: 2, name: "Field gallery" })).toBeTruthy()
    expect(grid?.className).toContain("columns-2")
    expect(screen.getByRole("button", { name: /Ridge line/ })).toBeTruthy()
  })

  it("tracks the selected piece in the readout and hands over on selection", () => {
    const { container } = render(<Example />)
    const readout = container.querySelector('[data-slot="gallery-block-readout"]')
    const stage = container.querySelector("[data-autoplay]")

    expect(readout?.textContent).toContain("No piece selected")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.click(screen.getByRole("button", { name: /Coast path/ }))

    expect(screen.getByRole("button", { name: /Coast path.*selected/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(readout?.textContent).toContain("SELECTED")
    expect(readout?.textContent).toContain("Coast path")
    expect(readout?.textContent).toContain("SEED 41")
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")

    fireEvent.click(screen.getByRole("button", { name: /Coast path.*selected/ }))
    expect(screen.getByRole("button", { name: /Coast path/ }).getAttribute("aria-pressed")).toBe("false")
    expect(readout?.textContent).toContain("No piece selected")
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as unknown as MediaQueryList,
  )
}

describe("Gallery Block living example", () => {
  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})

describe("GalleryBlock interaction upgrade", () => {
  it("stages the grid and gives tiles press feedback", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="gallery-block-grid"]')?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: /Coast path/ }).className).toContain("active:scale-[0.99]")
  })
})
