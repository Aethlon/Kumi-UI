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

  it("exposes token-only variants", () => {
    expect(viewerListVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(viewerListFallbackVariants({ tone: "rose" })).toContain("bg-rx-rose/15")
  })
})

describe("ViewerListExample", () => {
  it("changes how many viewers are visible", () => {
    render(<Example />)
    expect(screen.getByText("+10 MORE")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Show 4" }))
    expect(screen.queryByText("+10 MORE")).toBeNull()
    expect(screen.getByText("+8 MORE")).toBeTruthy()
  })
})
