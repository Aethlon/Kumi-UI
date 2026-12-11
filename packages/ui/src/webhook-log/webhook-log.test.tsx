/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WebhookLog } from "./webhook-log"
import type { WebhookDelivery } from "./webhook-log"
import Example from "./examples/webhook-log"

const Story = () => <Example />

const DELIVERIES: WebhookDelivery[] = [
  {
    id: "DEL_1",
    url: "https://api.kumi.dev/hooks/runs",
    method: "POST",
    status: 202,
    time: "08:41:32",
    event: "run.completed",
    headers: { "content-type": "application/json" },
    body: '{"run_id":"RUN_013"}',
  },
  {
    id: "DEL_2",
    url: "https://hooks.example.com/runs",
    method: "POST",
    status: 500,
    time: "08:36:51",
    event: "run.failed",
    headers: { "x-delivery-id": "DEL_2" },
    body: '{"error":"internal error"}',
  },
]

describe("webhook-log", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("expands a delivery through the staged grid-rows reveal", () => {
    const { container } = render(<WebhookLog deliveries={DELIVERIES} />)
    const root = container.querySelector('[data-slot="webhook-log"]')
    expect(root?.getAttribute("data-visible")).toBe("2")
    expect(container.querySelector('[data-slot="webhook-log-list"]')?.className).toContain("s02-list-in")

    const row = screen.getAllByRole("button").find((button) => button.textContent?.includes("run.completed"))
    expect(row).toBeTruthy()
    expect(row?.className).toContain("min-h-11")
    expect(row?.getAttribute("aria-expanded")).toBe("false")

    const detail = container.querySelector('[data-open="false"]')
    expect(detail?.className).toContain("[grid-template-rows:0fr]")

    fireEvent.click(row as HTMLElement)
    expect(row?.getAttribute("aria-expanded")).toBe("true")
    const openDetail = container.querySelector('[data-slot="webhook-log-detail"][data-open="true"]')
    expect(openDetail?.className).toContain("[grid-template-rows:1fr]")
    expect(openDetail?.className).toContain("transition-[grid-template-rows,opacity]")

    fireEvent.click(row as HTMLElement)
    expect(row?.getAttribute("aria-expanded")).toBe("false")
  })

  it("filters by status class and updates the visible count", () => {
    const { container } = render(<WebhookLog deliveries={DELIVERIES} />)
    fireEvent.click(screen.getByRole("button", { name: "5xx" }))
    const root = container.querySelector('[data-slot="webhook-log"]')
    expect(root?.getAttribute("data-filter")).toBe("5xx")
    expect(root?.getAttribute("data-visible")).toBe("1")
    expect(screen.getByText("1 DELIVERIES")).toBeTruthy()
    expect(screen.queryByText("run.completed")).toBeNull()
  })

  it("retry is busy while in flight", () => {
    const onRetry = vi.fn()
    render(<WebhookLog deliveries={DELIVERIES} onRetry={onRetry} />)
    const row = screen.getAllByRole("button").find((button) => button.textContent?.includes("run.failed"))
    fireEvent.click(row as HTMLElement)
    const retry = screen.getByRole("button", { name: "Retry delivery DEL_2" })
    fireEvent.click(retry)
    expect(onRetry).toHaveBeenCalledWith("DEL_2")
    expect(retry.getAttribute("aria-busy")).toBe("true")
    expect(retry.hasAttribute("disabled")).toBe(true)
  })
})
