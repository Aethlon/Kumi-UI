import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ResponseCard } from "./response-card"
import { responseCardVariants } from "./response-card.variants"
import Example from "./examples/response-card"

describe("ResponseCard", () => {
  it("renders status, duration, and body preview", () => {
    render(<ResponseCard status={404} statusText="Not Found" durationMs={41} sizeBytes={188} body='{"error":"not_found"}' />)
    expect(screen.getByText(/404 Not Found/)).toBeTruthy()
    expect(screen.getByText("41 MS")).toBeTruthy()
    expect(screen.getByText(/not_found/)).toBeTruthy()
  })

  it("switches to headers and copies the body", async () => {
    const onCopy = vi.fn()
    render(
      <ResponseCard
        status={200}
        headers={[{ name: "x-request-id", value: "req_1" }]}
        body='{"ok":true}'
        onCopy={onCopy}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Headers" }))
    expect(screen.getByText("req_1")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy response body" }))
    expect(onCopy).toHaveBeenCalledWith('{"ok":true}')
  })

  it("tab targets are 44px and the panel carries the active tab state", () => {
    const { container } = render(
      <ResponseCard status={200} headers={[{ name: "x-request-id", value: "req_1" }]} body='{"ok":true}' />,
    )
    const headers = screen.getByRole("button", { name: "Headers" })
    expect(headers.className).toContain("min-h-11")
    expect(headers.className).toContain("active:scale-[0.98]")
    expect(screen.getByRole("button", { name: "Copy response body" }).className).toContain("min-h-11")
    fireEvent.click(headers)
    expect(headers.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-tab="headers"]')?.className).toContain("s02-fade-in")
    expect(container.querySelector("pre") ?? container.querySelector('[data-tab="headers"]')).toBeTruthy()
  })

  it("shows the empty-body state", () => {
    render(<ResponseCard status={204} />)
    expect(screen.getByText("No response body.")).toBeTruthy()
    render(<Example />)
    expect(responseCardVariants({ size: "sm" })).toContain("text-xs")
  })
})
