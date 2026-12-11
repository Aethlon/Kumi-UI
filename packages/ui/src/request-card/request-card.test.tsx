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
    const { container } = render(<RequestCard method="GET" url="https://api.kumi.dev/orders" headers={[{ name: "accept", value: "application/json" }]} onCopy={onCopy} />)
    const toggle = screen.getByRole("button", { name: /Headers/ })
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.className).toContain("active:scale-[0.99]")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    const reveal = container.querySelector('[data-open="false"]')
    expect(reveal?.className).toContain("grid-rows-[0fr]")
    expect(reveal?.className).toContain("transition-[grid-template-rows,opacity,visibility]")
    fireEvent.click(toggle)
    expect(container.querySelector('[data-open="true"]')?.className).toContain("grid-rows-[1fr]")
    fireEvent.click(screen.getByRole("button", { name: "Copy request URL" }))
    expect(onCopy).toHaveBeenCalledWith("https://api.kumi.dev/orders")
  })

  it("example renders query chips and variants are wired", () => {
    render(<Example />)
    expect(screen.getAllByText(/coupon=WELCOME10/).length).toBeGreaterThan(0)
    expect(requestCardVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})
