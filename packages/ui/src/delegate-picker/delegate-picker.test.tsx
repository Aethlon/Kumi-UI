import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DelegatePicker } from "./delegate-picker"
import type { DelegatePickerAgent } from "./delegate-picker.types"
import { delegatePickerVariants } from "./delegate-picker.variants"
import Example from "./examples/delegate-picker"

const AGENTS: DelegatePickerAgent[] = [
  { id: "builder", name: "Builder", role: "Implementation", description: "Writes code" },
  { id: "scribe", name: "Scribe", role: "Docs", description: "Writes guides" },
  { id: "scout", name: "Scout", role: "Research", available: false },
]

describe("DelegatePicker", () => {
  it("renders agents and marks the default selection", () => {
    render(<DelegatePicker agents={AGENTS} defaultValue="scribe" />)
    expect(screen.getByRole("radio", { name: /Scribe/ }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByRole("radio", { name: /Builder/ }).getAttribute("aria-checked")).toBe("false")
  })

  it("fires onChange when an agent is chosen", () => {
    const onChange = vi.fn()
    render(<DelegatePicker agents={AGENTS} onChange={onChange} />)
    fireEvent.click(screen.getByRole("radio", { name: /Scribe/ }))
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ id: "scribe" }))
  })

  it("disables unavailable agents", () => {
    render(<DelegatePicker agents={AGENTS} />)
    expect((screen.getByRole("radio", { name: /Scout/ }) as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText("Busy")).toBeTruthy()
  })

  it("filters by search and shows the empty label", () => {
    render(<DelegatePicker agents={AGENTS} />)
    fireEvent.change(screen.getByLabelText("Search agents"), { target: { value: "docs" } })
    expect(screen.getByText("Scribe")).toBeTruthy()
    expect(screen.queryByText("Builder")).toBeNull()
    fireEvent.change(screen.getByLabelText("Search agents"), { target: { value: "zzz" } })
    expect(screen.getByText("No agents match your search.")).toBeTruthy()
  })

  it("supports the quiet variant", () => {
    expect(delegatePickerVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example reports the chosen delegate", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("radio", { name: /Reviewer/ }))
    expect(screen.getByText(/DELEGATE \/ REVIEWER/)).toBeTruthy()
  })

  it("stages the list in, pops the selection check and contains its scroll", () => {
    const { container } = render(<DelegatePicker agents={AGENTS} />)
    const list = screen.getByRole("radiogroup")
    expect(list.className).toContain("s02-list-in")
    expect(list.className).toContain("overscroll-contain")
    fireEvent.click(screen.getByRole("radio", { name: /Scribe/ }))
    const check = container.querySelector(".s02-check-pop")
    expect(check).toBeTruthy()
    const row = screen.getByRole("radio", { name: /Scribe/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("motion-reduce:transition-none")
  })

  it("announces the empty search result as a status", () => {
    render(<DelegatePicker agents={AGENTS} />)
    fireEvent.change(screen.getByLabelText("Search agents"), { target: { value: "zzz" } })
    const status = screen.getByRole("status")
    expect(status.textContent).toBe("No agents match your search.")
    expect(status.className).toContain("s02-item-in")
  })
})
