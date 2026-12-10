import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CheckboxCard } from "./checkbox-card"

afterEach(cleanup)

describe("CheckboxCard", () => {
  it("renders checkbox semantics unchecked by default", () => {
    render(<CheckboxCard title="SSO" description="Single sign-on" meta="+$4" />)
    const card = screen.getByRole("checkbox", { name: "SSO" })
    expect(card.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("Single sign-on")).toBeTruthy()
  })

  it("toggles on click uncontrolled and reports each state", () => {
    const onCheckedChange = vi.fn()
    render(<CheckboxCard title="SSO" onCheckedChange={onCheckedChange} />)
    const card = screen.getByRole("checkbox", { name: "SSO" })
    fireEvent.click(card)
    expect(card.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(card)
    expect(card.getAttribute("aria-checked")).toBe("false")
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]])
  })

  it("does not toggle while disabled", () => {
    const onCheckedChange = vi.fn()
    render(<CheckboxCard title="SSO" disabled onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "SSO" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(screen.getByRole("checkbox", { name: "SSO" }).getAttribute("aria-checked")).toBe("false")
  })
})
