import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ViewerList } from "./viewer-list"
import { viewerListFallbackVariants, viewerListVariants } from "./viewer-list.variants"
import Example from "./examples/viewer-list"

afterEach(cleanup)

const VIEWERS = [
  { name: "Miko Tanaka", tone: "sky" as const, viewedAt: "NOW" },
  { name: "Keropunk", tone: "emerald" as const, viewedAt: "2M AGO" },
  { name: "Yuki Oni", tone: "rose" as const, viewedAt: "9M AGO" },
]

describe("ViewerList", () => {
  it("renders viewers with dotmatrix viewed times", () => {
    const { container } = render(<ViewerList viewers={VIEWERS} />)
    expect(container.querySelectorAll('[data-slot="viewer-list-item"]')).toHaveLength(3)
    expect(screen.getByText("3")).toBeTruthy()
    expect(screen.getByText("2M AGO")).toBeTruthy()
  })

  it("uses total for the header count and folds the rest", () => {
    render(<ViewerList viewers={VIEWERS} total={12} max={2} />)
    expect(screen.getByText("+10 MORE")).toBeTruthy()
  })

  it("shows the empty label when there are no viewers", () => {
    render(<ViewerList viewers={[]} emptyLabel="No views yet" />)
    expect(screen.getByText("No views yet")).toBeTruthy()
  })

  it("settles rows and counts in, and keeps rows at touch height", () => {
    const { container, rerender } = render(<ViewerList viewers={VIEWERS} total={12} max={2} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="viewer-list-item"]')?.className).toContain("min-h-11")
    const count = () => container.querySelector('[data-slot="viewer-list-count"]')
    expect(count()?.className).toContain("s02-pop-in")
    expect(count()?.textContent).toBe("12")
    rerender(<ViewerList viewers={VIEWERS} total={20} max={2} />)
    expect(count()?.textContent).toBe("20")
    expect(screen.getByText("+18 MORE")).toBeTruthy()
    expect(container.querySelector('[data-slot="viewer-list-more"]')?.className).toContain("s02-pop-in")
  })

  it("exposes token-only variants", () => {
    expect(viewerListVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(viewerListFallbackVariants({ tone: "rose" })).toContain("bg-rx-rose/15")
  })
})

describe("ViewerListExample", () => {
  it("starts showing 2 of 12 and hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("+10 MORE")).toBeTruthy()
    expect(screen.getByText(/2 shown/)).toBeTruthy()
    const root = container.querySelector("[data-example='viewer-list']") as Element
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-handover")).toBe("true")
    expect(screen.getByText("+10 MORE")).toBeTruthy()
  })

  it("pauses the example loop on hover", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-example='viewer-list']") as Element
    fireEvent.mouseEnter(root)
    expect(root.getAttribute("data-loop-active")).toBeNull()
  })
})
