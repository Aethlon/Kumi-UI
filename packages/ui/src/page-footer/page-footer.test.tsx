import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { PageFooter } from "./page-footer"
import { pageFooterVariants } from "./page-footer.variants"
import Example from "./examples/page-footer"

afterEach(cleanup)

describe("PageFooter", () => {
  it("renders summary, dotmatrix meta, and actions", () => {
    render(
      <PageFooter
        summary="12 of 48 runs shown"
        meta="UPDATED 08:42"
        actions={<button type="button">Export</button>}
      />,
    )
    expect(screen.getByText("12 of 48 runs shown")).toBeTruthy()
    expect(screen.getByText("UPDATED 08:42").className).toContain("font-dotmatrix")
    expect(screen.getByRole("button", { name: "Export" })).toBeTruthy()
    expect(document.querySelector('[data-slot="page-footer"]')?.tagName).toBe("FOOTER")
  })

  it("renders the children slot below a separator with pagination", () => {
    render(
      <PageFooter summary="Page 1 of 4">
        <nav aria-label="Pagination">
          <button type="button">Next</button>
        </nav>
      </PageFooter>,
    )
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next" })).toBeTruthy()
    expect(document.querySelector('[data-slot="page-footer-separator"]')).toBeTruthy()
  })

  it("align=center centres the row", () => {
    render(<PageFooter align="center" summary="Centered" />)
    const row = document.querySelector('[data-slot="page-footer-row"]')
    expect(row?.className).toContain("justify-center")
    expect(document.querySelector('[data-slot="page-footer"]')?.getAttribute("data-align")).toBe("center")
  })

  it("variants map to surfaces", () => {
    expect(pageFooterVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(pageFooterVariants({ surface: "borderless" })).toContain("border-transparent")
  })

  it("interactive: framer pagination state updates summary text", () => {
    function Demo() {
      const [page, setPage] = useState(1)
      return (
        <PageFooter
          summary={`Page ${page} of 3`}
          actions={
            <button type="button" onClick={() => setPage((value) => Math.min(3, value + 1))}>
              Next page
            </button>
          }
        />
      )
    }
    render(<Demo />)
    expect(screen.getByText("Page 1 of 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next page" }))
    expect(screen.getByText("Page 2 of 3")).toBeTruthy()
  })

  it("stages the secondary slot and parks the living example under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="page-footer-content"]')?.className).toContain(
      "s02-list-in",
    )

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("moves the page from the pagination controls", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "3" }))
    expect(screen.getByText(/25-36 of 48 runs/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "3" }).getAttribute("aria-current")).toBe("page")
  })
})
