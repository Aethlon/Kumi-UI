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

  it("keeps the typed value editable after asking", () => {
    render(<NlQueryBar defaultValue="Revenue by quarter" />)
    fireEvent.click(screen.getByRole("button", { name: /Ask/ }))
    const input = screen.getByLabelText("Ask in plain language") as HTMLInputElement
    expect(input.value).toBe("Revenue by quarter")
    fireEvent.change(input, { target: { value: "Churn by segment" } })
    expect(input.value).toBe("Churn by segment")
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

  it("living example is static under reduced motion and hands over on pointer interaction", async () => {
    const { default: Example } = await import("./examples/nl-query-bar")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
