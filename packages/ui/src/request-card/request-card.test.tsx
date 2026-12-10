import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RequestCard } from "./request-card"
import { requestCardVariants } from "./request-card.variants"
import Example from "./examples/request-card"

describe("RequestCard", () => {
  it("shows method, url, headers, and body", () => {
    render(
      <RequestCard
        method="POST"
        url="https://api.kumi.dev/checkout"
        headers={{ "content-type": "application/json" }}
        body='{"ok":true}'
      />,
    )
    expect(screen.getByText("POST")).toBeTruthy()
    expect(screen.getByText("content-type")).toBeTruthy()
    expect(screen.getByText("application/json")).toBeTruthy()
    expect(screen.getByText(/"ok":true/)).toBeTruthy()
  })

  it("collapses headers and copies the URL", async () => {
    const onCopy = vi.fn()
    render(<RequestCard method="GET" url="https://api.kumi.dev/orders" headers={[{ name: "accept", value: "application/json" }]} onCopy={onCopy} />)
    const toggle = screen.getByRole("button", { name: /Headers/ })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText("application/json")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Copy request URL" }))
    expect(onCopy).toHaveBeenCalledWith("https://api.kumi.dev/orders")
  })

  it("example renders query chips and variants are wired", () => {
    render(<Example />)
    expect(screen.getAllByText(/coupon=WELCOME10/).length).toBeGreaterThan(0)
    expect(requestCardVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})
