import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PlanPicker } from "./plan-picker"

const PLANS = [
  { value: "starter", title: "Starter", price: 0, period: "/ MO", features: ["3 projects"] },
  { value: "pro", title: "Pro", price: 20, period: "/ MO", badge: "POPULAR", features: ["Unlimited"] },
  { value: "team", title: "Team", price: 49, period: "/ MO", disabled: true },
]

afterEach(cleanup)

describe("PlanPicker", () => {
  it("renders a radiogroup with plan prices", () => {
    render(<PlanPicker plans={PLANS} defaultValue="pro" label="Choose a plan" />)
    expect(screen.getByRole("radiogroup", { name: "Choose a plan" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("$20")).toBeTruthy()
    expect(screen.getByText("POPULAR")).toBeTruthy()
  })

  it("selects another plan on click and reports its value", () => {
    const onValueChange = vi.fn()
    render(<PlanPicker plans={PLANS} defaultValue="starter" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(onValueChange).toHaveBeenCalledWith("pro")
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("SELECTED: PRO · $20")).toBeTruthy()
  })

  it("does not select a disabled plan", () => {
    const onValueChange = vi.fn()
    render(<PlanPicker plans={PLANS} defaultValue="starter" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Team" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
