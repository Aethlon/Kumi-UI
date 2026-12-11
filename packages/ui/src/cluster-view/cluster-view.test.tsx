import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ClusterView } from "./cluster-view"

const CLUSTERS = [
  { id: "support", name: "Support", size: 214, centroid: { x: -0.62, y: 0.44 }, tone: "sky" as const, description: "Login failures.", share: 0.57 },
  { id: "billing", name: "Billing", size: 128, centroid: { x: 0.52, y: 0.48 }, tone: "emerald" as const, description: "Invoices and refunds.", share: 0.34 },
  { id: "product", name: "Product", size: 36, centroid: { x: 0.08, y: -0.42 }, tone: "violet" as const },
]

afterEach(cleanup)

describe("ClusterView", () => {
  it("renders cluster cards and a map, then inspects the selection", () => {
    const onSelectCluster = vi.fn()
    const { container } = render(
      <ClusterView clusters={CLUSTERS} onSelectCluster={onSelectCluster} />,
    )
    expect(container.querySelector('[data-slot="cluster-view"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="cluster-card"]')).toHaveLength(3)
    expect(container.querySelectorAll('[data-slot="cluster-map-group"]')).toHaveLength(3)
    expect(screen.getByText("3 clusters")).toBeTruthy()
    expect(screen.getByText(/Select a cluster to inspect/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Billing, 128 members/ }))
    expect(onSelectCluster).toHaveBeenCalledWith(CLUSTERS[1])
    const readout = container.querySelector('[data-slot="cluster-view-readout"]')
    expect(readout?.textContent).toContain("Billing")
    expect(readout?.textContent).toContain("centroid x +0.52")
    expect(readout?.textContent).toContain("n=128")
    const supportGroup = container.querySelector('[data-cluster-id="support"]')
    expect(supportGroup?.getAttribute("opacity")).toBe("0.25")
    const billingGroup = container.querySelector('[data-cluster-id="billing"]')
    expect(billingGroup?.getAttribute("opacity")).toBe("1")
  })

  it("stages the card list reveal", () => {
    const { container } = render(<ClusterView clusters={CLUSTERS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector('[data-slot="cluster-view-readout"]')).toBeTruthy()
  })

  it("shows an empty message without clusters", () => {
    render(<ClusterView clusters={[]} emptyMessage="No clusters yet." />)
    expect(screen.getByText("No clusters yet.")).toBeTruthy()
  })
})

describe("ClusterView example", () => {
  it("reselects from the default cluster", async () => {
    const { default: Example } = await import("./examples/cluster-view")
    const { container } = render(<Example />)
    const readout = () =>
      container.querySelector('[data-slot="cluster-view-readout"]')?.textContent ?? ""
    expect(readout()).toContain("Support")
    fireEvent.click(screen.getByRole("button", { name: /Product, 36 members/ }))
    expect(readout()).toContain("centroid x +0.08")
    expect(readout()).toContain("n=36")
  })
})
