import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ClusterCard } from "./cluster-card"

afterEach(cleanup)

describe("ClusterCard", () => {
  it("renders name with dotmatrix size, centroid and share meta", () => {
    const { container } = render(
      <ClusterCard
        name="Billing"
        size={128}
        centroid={{ x: 0.52, y: -0.18 }}
        tone="emerald"
        description="Invoices and refunds."
        share={0.34}
      />,
    )
    expect(container.querySelector('[data-slot="cluster-card"]')).toBeTruthy()
    expect(screen.getByText("Billing")).toBeTruthy()
    expect(screen.getByText("Invoices and refunds.")).toBeTruthy()
    expect(screen.getByText("n=128")).toBeTruthy()
    expect(screen.getByText("x +0.52 · y −0.18")).toBeTruthy()
    expect(screen.getByText("34%")).toBeTruthy()
  })

  it("fires onSelect on click and Enter, but not on other keys", () => {
    const onSelect = vi.fn()
    render(
      <ClusterCard name="Support" size={214} selected onSelect={onSelect} />,
    )
    const card = screen.getByRole("button", { name: /Support, 214 members/ })
    expect(card.getAttribute("aria-pressed")).toBe("true")
    expect(card.getAttribute("data-selected")).toBe("true")
    fireEvent.click(card)
    fireEvent.keyDown(card, { key: "Enter" })
    fireEvent.keyDown(card, { key: "Tab" })
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it("keeps a 44px touch target while interactive", () => {
    render(<ClusterCard name="Support" size={214} onSelect={() => undefined} />)
    const card = screen.getByRole("button", { name: /Support, 214 members/ })
    expect(card.className).toContain("min-h-11")
    expect(card.className).toContain("active:scale-[0.99]")
  })

  it("is not interactive without onSelect", () => {
    const { container } = render(<ClusterCard name="Product" size={36} />)
    const card = container.querySelector('[data-slot="cluster-card"]')
    expect(card?.getAttribute("role")).toBeNull()
    expect(card?.getAttribute("tabindex")).toBeNull()
  })
})

describe("ClusterCard example", () => {
  it("moves selection between cards", async () => {
    const { default: Example } = await import("./examples/cluster-card")
    render(<Example />)
    const billing = screen.getByRole("button", { name: /Billing, 128 members/ })
    expect(billing.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(billing)
    expect(billing.getAttribute("aria-pressed")).toBe("true")
  })
})
