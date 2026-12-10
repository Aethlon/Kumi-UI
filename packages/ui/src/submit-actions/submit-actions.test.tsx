import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SubmitActions } from "./submit-actions"

afterEach(cleanup)

describe("SubmitActions", () => {
  it("fires submit and the optional secondary action", () => {
    const onSubmit = vi.fn()
    const onSecondary = vi.fn()
    render(<SubmitActions submitLabel="Publish" secondaryLabel="Save draft" status="Ready when you are" onSubmit={onSubmit} onSecondary={onSecondary} />)
    expect(screen.getByText("Ready when you are")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Save draft" }))
    expect(onSecondary).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Publish" }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it("shows loading and disables both actions", () => {
    render(<SubmitActions submitLabel="Publish" secondaryLabel="Save draft" loading onSubmit={vi.fn()} />)
    const submit = screen.getByRole("button", { name: /Submitting/ })
    expect(submit).toHaveProperty("disabled", true)
    expect(submit.getAttribute("aria-busy")).toBe("true")
    expect(screen.getByRole("button", { name: "Save draft" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy()
  })

  it("hides the secondary button when no label is given", () => {
    render(<SubmitActions submitLabel="Send" disabled onSubmit={vi.fn()} />)
    expect(screen.getAllByRole("button")).toHaveLength(1)
    expect(screen.getByRole("button", { name: "Send" })).toHaveProperty("disabled", true)
  })
})
