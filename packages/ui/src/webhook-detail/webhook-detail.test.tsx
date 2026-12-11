import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WebhookDetail } from "./webhook-detail"

const writeText = vi.fn(async (_text: string) => undefined)

function setupClipboard() {
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
}

const baseProps = {
  deliveryId: "wh_9f31ka",
  event: "invoice.paid",
  endpoint: "https://hooks.kumi.dev/invoices",
  status: 200,
  deliveredAt: "08:42:11",
  payload: { id: "inv_1042", amount: 4200, currency: "usd" },
  headers: { "content-type": "application/json", "webhook-id": "wh_9f31ka" },
  attempts: [
    { at: "08:41:52", status: 500, durationMs: 812, message: "upstream timeout" },
    { at: "08:42:11", status: 200, durationMs: 143 },
  ],
}

describe("webhook-detail", () => {
  it("renders meta, payload and attempts", () => {
    render(<WebhookDetail {...baseProps} />)
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    expect(screen.getByText("wh_9f31ka")).toBeTruthy()
    expect(screen.getByText(/upstream timeout/)).toBeTruthy()
    expect(screen.getByText(/"amount": 4200/)).toBeTruthy()
  })

  it("copies the formatted payload", () => {
    setupClipboard()
    writeText.mockClear()
    render(<WebhookDetail {...baseProps} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Copy code" })[1] as HTMLElement)
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"amount": 4200'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"currency": "usd"'))
  })

  it("calls onRetry with the delivery id", () => {
    const onRetry = vi.fn()
    render(<WebhookDetail {...baseProps} status={500} onRetry={onRetry} />)
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }))
    expect(onRetry).toHaveBeenCalledWith("wh_9f31ka")
  })

  it("exposes delivery state on the root and staggers attempts", () => {
    const { container, rerender } = render(<WebhookDetail {...baseProps} />)
    const root = container.querySelector('[data-slot="webhook-detail"]')
    expect(root?.getAttribute("data-status")).toBe("200")
    expect(root?.getAttribute("data-delivered")).toBe("true")
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    expect(container.textContent).toContain("200 delivered")

    rerender(<WebhookDetail {...baseProps} status={500} />)
    expect(root?.getAttribute("data-status")).toBe("500")
    expect(root?.getAttribute("data-delivered")).toBe("false")
    expect(container.textContent).toContain("500 failed")
  })

  it("retry button is busy and disabled while a retry is in flight", () => {
    render(<WebhookDetail {...baseProps} status={500} onRetry={() => undefined} />)
    const button = screen.getByRole("button", { name: /Retry/ })
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(button.getAttribute("aria-busy")).toBe("true")
    expect(button.hasAttribute("disabled")).toBe(true)
  })

  it("renders an empty attempts state", () => {
    render(<WebhookDetail {...baseProps} attempts={[]} />)
    expect(screen.getByText("No attempts recorded.")).toBeTruthy()
  })
})
