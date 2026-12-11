import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ApproveBar } from "./approve-bar"
import { ApproveBarExample } from "./examples/approve-bar"

describe("ApproveBar", () => {
  it("rolls reviewer states up against the requirement", () => {
    render(
      <ApproveBar
        requiredApprovals={2}
        approvers={[
          { name: "Priya Nair", status: "approved" },
          { name: "Sam Ortiz", status: "pending" },
        ]}
      />,
    )
    expect(screen.getByText("1/2 APPROVALS")).toBeTruthy()
    expect(screen.getByText("1 more approval needed")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1")
    expect(meter.getAttribute("aria-valuetext")).toContain("required approvals")
  })

  it("exposes a data-slot and reports met requirement", () => {
    const { container } = render(
      <ApproveBar requiredApprovals={1} approvers={[{ name: "Mina Park", status: "approved" }]} />,
    )
    const root = container.querySelector('[data-slot="approve-bar"]')
    expect(root?.getAttribute("data-met")).toBe("true")
    expect(screen.getByText("Required approvals met")).toBeTruthy()
  })

  it("living example starts pending, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<ApproveBarExample />)
    expect(screen.getByText("1 more approval needed")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
