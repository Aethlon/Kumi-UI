import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ActionItemCard } from "./action-item-card"
import { actionItemCardVariants } from "./action-item-card.variants"
import Example from "./examples/action-item-card"

describe("ActionItemCard", () => {
  it("renders title, priority badge, owner and due", () => {
    const { container } = render(
      <ActionItemCard
        title="Send the Q3 recap to finance"
        description="Include the churn table."
        owner="Mina Rao"
        due="Thu · 17:00"
        priority="high"
      />,
    )
    expect(container.querySelector('[data-slot="action-item-card"]')).toBeTruthy()
    expect(screen.getByText("Send the Q3 recap to finance")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(screen.getByText("Mina Rao")).toBeTruthy()
    expect(screen.getByText(/Thu · 17:00/)).toBeTruthy()
  })

  it("toggles completion uncontrolled and fires the callback", () => {
    const onCheckedChange = vi.fn()
    const { container } = render(
      <ActionItemCard title="Book the review room" onCheckedChange={onCheckedChange} />,
    )
    fireEvent.click(screen.getByRole("checkbox", { name: /Mark complete/ }))
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(
      container
        .querySelector('[data-slot="action-item-card"]')
        ?.getAttribute("data-checked"),
    ).toBe("true")
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Completed")).toBeTruthy()
  })

  it("respects controlled checked and disabled", () => {
    const onCheckedChange = vi.fn()
    render(
      <ActionItemCard
        title="Locked task"
        checked={false}
        disabled
        onCheckedChange={onCheckedChange}
      />,
    )
    const box = screen.getByRole("checkbox", { name: /Mark complete/ })
    expect(box.getAttribute("data-disabled")).not.toBeNull()
    fireEvent.click(box)
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("exposes token-only variants", () => {
    expect(actionItemCardVariants({})).toContain("rounded-2xl")
    expect(actionItemCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("ActionItemCardExample", () => {
  it("counts completed tasks as cards are checked", () => {
    render(<Example />)
    expect(screen.getByText(/0 of 3 done/)).toBeTruthy()
    fireEvent.click(screen.getAllByRole("checkbox")[0])
    expect(screen.getByText(/1 of 3 done/)).toBeTruthy()
  })
})
