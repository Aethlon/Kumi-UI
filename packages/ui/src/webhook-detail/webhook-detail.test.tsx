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

  it("renders an empty attempts state", () => {
    render(<WebhookDetail {...baseProps} attempts={[]} />)
    expect(screen.getByText("No attempts recorded.")).toBeTruthy()
  })
})
