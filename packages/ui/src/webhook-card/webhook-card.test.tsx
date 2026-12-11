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

  it("payload reveal is staged (grid-rows) and inert while closed", () => {
    const { container } = render(
      <WebhookCard event="invoice.paid" payload={{ id: "inv_1" }} />,
    )
    const region = container.querySelector('[data-slot="webhook-card-payload"]')
    expect(region?.getAttribute("data-open")).toBe("false")
    expect(region?.className).toContain("[grid-template-rows:0fr]")
    expect(region?.className).toContain("transition-[grid-template-rows,opacity]")
    const toggle = screen.getByRole("button", { name: "Toggle payload preview" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(toggle.className).toContain("min-h-11")

    fireEvent.click(toggle)
    expect(region?.getAttribute("data-open")).toBe("true")
    expect(region?.className).toContain("[grid-template-rows:1fr]")
    expect(screen.getByRole("button", { name: "Toggle payload preview" }).getAttribute("aria-expanded")).toBe("true")
  })

  it("tracks status on the root and re-keys the badge when redelivery starts", () => {
    const { container } = render(
      <WebhookCard event="order.created" status="failed" attempts={1} maxAttempts={3} payload={{ id: "ord_1" }} />,
    )
    const root = container.querySelector('[data-slot="webhook-card"]')
    expect(root?.getAttribute("data-status")).toBe("failed")
    const redeliver = screen.getByRole("button", { name: "Redeliver webhook" })
    expect(redeliver.className).toContain("min-h-11")
    fireEvent.click(redeliver)
    expect(root?.getAttribute("data-status")).toBe("retrying")
    expect(redeliver.getAttribute("aria-busy")).toBe("true")
    expect(screen.getByText("Retrying")).toBeTruthy()
  })

  it("example wires redelivery counting and variants", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Redeliver webhook" }))
    expect(screen.getByText(/REDELIVER CLICKS THIS SESSION: 1/)).toBeTruthy()
    expect(webhookCardVariants({ variant: "panel" })).toContain("bg-popover")
  })
})
