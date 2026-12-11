import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SemanticSearchBar } from "./semantic-search-bar"

afterEach(cleanup)

describe("SemanticSearchBar", () => {
  it("toggles filter chips and reports them on submit", () => {
    const onSearch = vi.fn()
    const onFiltersChange = vi.fn()
    const { container } = render(
      <SemanticSearchBar
        filters={["Docs", "PDFs"]}
        defaultActiveFilters={["Docs"]}
        onSearch={onSearch}
        onFiltersChange={onFiltersChange}
        resultCount={56}
      />,
    )
    expect(container.querySelector('[data-slot="semantic-search-bar"]')).toBeTruthy()
    const pdfs = screen.getByRole("button", { name: "PDFs" })
    expect(pdfs.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(pdfs)
    expect(onFiltersChange).toHaveBeenCalledWith(["Docs", "PDFs"])
    expect(pdfs.getAttribute("aria-pressed")).toBe("true")

    fireEvent.change(screen.getByLabelText("Semantic search"), {
      target: { value: "invoice approvals" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Search/ }))
    expect(onSearch).toHaveBeenCalledWith("invoice approvals", ["Docs", "PDFs"])
    const readout = container.querySelector('[data-slot="semantic-search-readout"]')
    expect(readout?.textContent).toContain("invoice approvals")
    expect(readout?.textContent).toContain("56 results")
  })

  it("submitting an empty query still reports filters", () => {
    const onSearch = vi.fn()
    render(<SemanticSearchBar filters={["Docs"]} onSearch={onSearch} />)
    fireEvent.click(screen.getByRole("button", { name: /Search/ }))
    expect(onSearch).toHaveBeenCalledWith("", [])
    expect(screen.getByText("All content")).toBeTruthy()
  })
})

describe("SemanticSearchBar example", () => {
  it("living example is static under reduced motion and hands over on pointer interaction", async () => {
    const { default: Example } = await import("./examples/semantic-search-bar")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("searches with controlled filters", async () => {
    const { default: Example } = await import("./examples/semantic-search-bar")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "PDFs" }))
    fireEvent.change(screen.getByLabelText("Semantic search"), {
      target: { value: "invoice approvals" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Search/ }))
    expect(screen.getByText(/56 results/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "PDFs" }).getAttribute("aria-pressed")).toBe("true")
  })
})
