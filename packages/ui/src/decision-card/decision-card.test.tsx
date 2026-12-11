import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DecisionCard } from "./decision-card"
import Example from "./examples/decision-card"

const OPTIONS = [
  { id: "ship", label: "Ship now", description: "Deploy RELAY-0420" },
  { id: "canary", label: "Canary first", description: "Watch metrics for an hour" },
]

describe("decision-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("approves the selected option and swaps to a staged resolved state", () => {
    const onSubmit = vi.fn()
    const { container } = render(
      <DecisionCard prompt="Ship it?" options={OPTIONS} defaultSelectedId="canary" onSubmit={onSubmit} />,
    )
    expect(container.querySelector('[data-slot="decision-card"]')?.getAttribute("data-state")).toBe("pending")

    fireEvent.click(screen.getByRole("button", { name: "Approve" }))

    const resolved = container.querySelector('[data-slot="decision-card"]')
    expect(resolved?.getAttribute("data-state")).toBe("approved")
    expect(resolved?.getAttribute("data-open")).toBe("true")
    expect(resolved?.className).toContain("s02-pop-in")
    expect(screen.getByText(/Approved/)).toBeTruthy()
    expect(screen.getByText(/Canary first/)).toBeTruthy()
    expect(onSubmit).toHaveBeenCalledWith("canary", "")

    fireEvent.click(screen.getByRole("button", { name: /undo/i }))
    expect(container.querySelector('[data-slot="decision-card"]')?.getAttribute("data-state")).toBe("pending")
  })

  it("sends a custom answer with exactly one payload path", () => {
    const onSubmit = vi.fn()
    const { container } = render(
      <DecisionCard prompt="Ship it?" options={OPTIONS} onSubmit={onSubmit} />,
    )
    fireEvent.change(screen.getByLabelText("Custom answer"), { target: { value: "Wait for review" } })
    expect(screen.getByRole("button", { name: "Approve" })).toHaveProperty("disabled", true)

    fireEvent.click(screen.getByRole("button", { name: "Send custom answer" }))

    expect(container.querySelector('[data-slot="decision-card"]')?.getAttribute("data-state")).toBe("custom")
    expect(screen.getByText(/Sent/)).toBeTruthy()
    expect(onSubmit).toHaveBeenCalledWith(null, "Wait for review")
  })

  it("declines with the rose outcome and its printed word", () => {
    const onSubmit = vi.fn()
    const { container } = render(
      <DecisionCard prompt="Ship it?" options={OPTIONS} onSubmit={onSubmit} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Decline" }))
    expect(container.querySelector('[data-slot="decision-card"]')?.getAttribute("data-state")).toBe("declined")
    expect(screen.getByText(/Declined/)).toBeTruthy()
    expect(onSubmit).toHaveBeenCalledWith(null, "")
  })
})
