import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { NlQueryBar } from "./nl-query-bar"

afterEach(cleanup)

describe("NlQueryBar", () => {
  it("submits the typed query and shows a readout", () => {
    const onAsk = vi.fn()
    const { container } = render(<NlQueryBar onAsk={onAsk} resultCount={128} />)
    expect(container.querySelector('[data-slot="nl-query-bar"]')).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Ask in plain language"), {
      target: { value: "Revenue by quarter" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Ask/ }))
    expect(onAsk).toHaveBeenCalledWith("Revenue by quarter")
    const readout = container.querySelector('[data-slot="nl-query-readout"]')
    expect(readout?.textContent).toContain("Revenue by quarter")
    expect(readout?.textContent).toContain("128 rows")
  })

  it("submits a suggestion chip without typing", () => {
    const onAsk = vi.fn()
    render(<NlQueryBar onAsk={onAsk} suggestions={["Churn by segment"]} />)
    fireEvent.click(screen.getByRole("button", { name: "Churn by segment" }))
    expect(onAsk).toHaveBeenCalledWith("Churn by segment")
    expect(screen.getAllByText("Churn by segment")).toHaveLength(2)
  })

  it("disables Ask while empty or loading", () => {
    const { rerender } = render(<NlQueryBar />)
    expect(screen.getByRole("button", { name: /Ask/ }).hasAttribute("disabled")).toBe(true)
    rerender(<NlQueryBar isLoading defaultValue="Revenue" />)
    expect(screen.getByRole("button", { name: /Asking/ }).hasAttribute("disabled")).toBe(true)
  })
})

describe("NlQueryBar example", () => {
  it("shows a row count for a revenue question", async () => {
    const { default: Example } = await import("./examples/nl-query-bar")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Revenue by quarter" }))
    expect(screen.getByText("128 rows")).toBeTruthy()
  })
})
