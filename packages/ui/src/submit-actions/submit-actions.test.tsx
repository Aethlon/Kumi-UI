import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SubmitActions } from "./submit-actions"
import Example from "./examples/submit-actions"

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

  it("crossfades the submit label in a stable-width stack", () => {
    const { container, rerender } = render(<SubmitActions submitLabel="Publish" onSubmit={vi.fn()} />)
    const layers = container.querySelectorAll('[data-slot="submit-actions"] button .grid > span')
    expect(layers[0].getAttribute("aria-hidden")).toBeNull()
    expect(layers[1].getAttribute("aria-hidden")).toBe("true")
    rerender(<SubmitActions submitLabel="Publish" loading onSubmit={vi.fn()} />)
    expect(layers[0].getAttribute("aria-hidden")).toBe("true")
    expect(layers[1].getAttribute("aria-hidden")).toBeNull()
    expect(layers[0].className).toContain("motion-reduce:transition-none")
  })

  it("keeps the status in a live region and 44px press targets", () => {
    render(<SubmitActions submitLabel="Send" status="Draft ready" onSubmit={vi.fn()} />)
    expect(screen.getByText("Draft ready").closest('[aria-live="polite"]')).toBeTruthy()
    const submit = screen.getByRole("button", { name: "Send" })
    expect(submit.className).toContain("max-sm:min-h-11")
    expect(screen.getByText("Draft ready").parentElement?.className).toContain("s02-list-in")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(container.querySelector('[data-slot="submit-actions"]') as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
