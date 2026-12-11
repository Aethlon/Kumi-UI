import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EndpointCard } from "./endpoint-card"

describe("endpoint-card", () => {
  it("renders method, path and auth badge", () => {
    render(
      <EndpointCard method="GET" path="/v1/invoices" summary="List invoices" auth="bearer" latencyMs={42} />,
    )
    expect(screen.getByText("GET")).toBeTruthy()
    expect(screen.getByText("/v1/invoices")).toBeTruthy()
    expect(screen.getByText("List invoices")).toBeTruthy()
    expect(screen.getByText("42ms")).toBeTruthy()
  })

  it("fires onSelect and exposes an accessible name", () => {
    const onSelect = vi.fn()
    render(
      <EndpointCard method="POST" path="/v1/invoices/:id/pay" summary="Settle" auth="apiKey" onSelect={onSelect} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /POST \/v1\/invoices\/:id\/pay/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("marks public endpoints as public", () => {
    render(<EndpointCard method="GET" path="/v1/public/status" auth="public" />)
    expect(screen.getByText("Public")).toBeTruthy()
  })

  it("prints the selected word and carries press/touch states", () => {
    render(<EndpointCard method="GET" path="/v1/invoices" selected onSelect={vi.fn()} />)
    const button = screen.getByRole("button", { name: /GET \/v1\/invoices/ })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("selected")).toBeTruthy()
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.99]")
    expect(button.className).toContain("motion-reduce:transition-none")
  })
})
