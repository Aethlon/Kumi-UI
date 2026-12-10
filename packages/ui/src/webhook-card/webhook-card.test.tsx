import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WebhookCard } from "./webhook-card"
import { webhookCardVariants } from "./webhook-card.variants"
import Example from "./examples/webhook-card"

describe("WebhookCard", () => {
  it("renders event, attempts, and payload meta", () => {
    render(
      <WebhookCard event="invoice.paid" endpoint="https://hooks.kumi.dev/billing" status="failed" attempts={2} maxAttempts={5} signature="whsec_abc" receivedAt="08:42 UTC" payload={{ id: "inv_1" }} />,
    )
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    expect(screen.getByText("Failed")).toBeTruthy()
    expect(screen.getByText("ATTEMPT 2/5")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Toggle payload preview" }))
    expect(screen.getByText(/"inv_1"/)).toBeTruthy()
  })

  it("redelivers: increments attempts and enters retrying state", async () => {
    const onRedeliver = vi.fn()
    render(<WebhookCard event="order.created" status="failed" attempts={1} maxAttempts={3} payload={{ id: "ord_1" }} onRedeliver={onRedeliver} />)
    fireEvent.click(screen.getByRole("button", { name: "Redeliver webhook" }))
    expect(onRedeliver).toHaveBeenCalledWith(2)
    expect(screen.getAllByText(/Retrying/).length).toBeGreaterThan(0)
    expect(screen.getByText(/ATTEMPT 2\/3/)).toBeTruthy()
  })

  it("example wires redelivery counting and variants", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Redeliver webhook" }))
    expect(screen.getByText(/REDELIVER CLICKS THIS SESSION: 1/)).toBeTruthy()
    expect(webhookCardVariants({ variant: "panel" })).toContain("bg-popover")
  })
})
