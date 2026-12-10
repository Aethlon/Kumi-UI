import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalQueue } from "./approval-queue"

const ITEMS = [
  { id: "1", title: "Edit src/settings.tsx", detail: "24 lines changed", risk: "medium" as const },
  { id: "2", title: "Deploy RELAY-0420", detail: "Production restart", risk: "high" as const },
]

describe("approval-queue", () => {
  it("renders the first item with its position and risk", () => {
    const { container } = render(<ApprovalQueue items={ITEMS} />)
    expect(container.querySelector('[data-slot="approval-queue"]')?.getAttribute("data-index")).toBe("0")
    expect(screen.getByText("Edit src/settings.tsx")).toBeTruthy()
    expect(screen.getByText("1 / 2")).toBeTruthy()
    expect(screen.getByText("MEDIUM")).toBeTruthy()
  })

  it("advances the queue after each decision and reports the item", () => {
    const onApprove = vi.fn()
    const onDeny = vi.fn()
    const { container } = render(
      <ApprovalQueue items={ITEMS} onApprove={onApprove} onDeny={onDeny} />,
    )

    fireEvent.click(screen.getByRole("button", { name: /Approve/ }))
    expect(onApprove).toHaveBeenCalledWith(ITEMS[0])
    expect(screen.getByText("Deploy RELAY-0420")).toBeTruthy()
    expect(screen.getByText("2 / 2")).toBeTruthy()
    expect(container.querySelector('[data-slot="approval-queue"]')?.getAttribute("data-last-decision")).toBe("approved")

    fireEvent.click(screen.getByRole("button", { name: "Deny" }))
    expect(onDeny).toHaveBeenCalledWith(ITEMS[1])
    expect(screen.getByText("Queue clear")).toBeTruthy()
    expect(screen.getByText("Queue clear").closest(".s02-pop-in")).toBeTruthy()
  })

  it("stages each item through the presence layer with 44px actions", () => {
    const { container } = render(<ApprovalQueue items={ITEMS} />)
    const item = container.querySelector("[data-item-id]")
    expect(item).toBeTruthy()
    expect(item!.getAttribute("data-item-id")).toBe("1")
    expect(screen.getByRole("button", { name: /Approve/ }).className).toContain("min-h-11")
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
  })
})
