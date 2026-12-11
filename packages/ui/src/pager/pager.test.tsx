import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Pager } from "./pager"

describe("Pager", () => {
  it("renders every page for short ranges with the current page marked", () => {
    render(<Pager page={2} totalPages={5} onPageChange={vi.fn()} />)
    expect(screen.getByRole("button", { name: /go to page 2/i })).toHaveAttribute(
      "aria-current",
      "page",
    )
    expect(screen.getByRole("button", { name: /go to page 5/i })).toBeTruthy()
  })

  it("calls onPageChange when a page is clicked", () => {
    const onPageChange = vi.fn()
    render(<Pager page={2} totalPages={5} onPageChange={onPageChange} />)
    fireEvent.click(screen.getByRole("button", { name: /go to page 4/i }))
    expect(onPageChange).toHaveBeenCalledWith(4)
    fireEvent.click(screen.getByRole("button", { name: /go to next page/i }))
    expect(onPageChange).toHaveBeenCalledWith(3)
  })

  it("disables Previous on the first page and Next on the last", () => {
    const { rerender } = render(<Pager page={1} totalPages={3} />)
    expect(screen.getByRole("button", { name: /go to previous page/i })).toBeDisabled()
    rerender(<Pager page={3} totalPages={3} />)
    expect(screen.getByRole("button", { name: /go to next page/i })).toBeDisabled()
  })

  it("collapses long ranges with ellipses", () => {
    const { container } = render(<Pager page={10} totalPages={20} />)
    expect(container.querySelectorAll('[data-slot="pagination-ellipsis"]')).toHaveLength(2)
    expect(screen.getByRole("button", { name: "Go to page 1" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Go to page 20" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Go to page 10" })).toHaveAttribute(
      "aria-current",
      "page",
    )
  })

  it("shows the page readout when showInfo is set", () => {
    render(<Pager page={2} totalPages={9} showInfo />)
    expect(screen.getByText("02 / 09")).toBeTruthy()
  })

  it("announces readout changes and reveals the new value", () => {
    const { container, rerender } = render(<Pager page={2} totalPages={9} showInfo />)
    const readout = container.querySelector('[data-slot="pager-readout"]')
    expect(readout?.getAttribute("aria-live")).toBe("polite")
    expect(container.querySelector('[data-slot="pager-readout-value"]')?.className).toContain(
      "s02-reveal",
    )
    rerender(<Pager page={4} totalPages={9} showInfo />)
    expect(screen.getByText("04 / 09")).toBeTruthy()
    expect(screen.getByRole("button", { name: /go to page 4/i })).toHaveAttribute(
      "aria-current",
      "page",
    )
  })
})
