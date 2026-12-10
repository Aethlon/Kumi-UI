import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ComposerField } from "./composer-field"
import { composerFieldVariants } from "./composer-field.variants"

afterEach(cleanup)

describe("ComposerField", () => {
  it("renders a labelled textarea", () => {
    render(<ComposerField label="Draft message" placeholder="Write…" />)
    expect(screen.getByLabelText("Draft message")).toBeTruthy()
    expect(screen.getByPlaceholderText("Write…")).toBeTruthy()
  })

  it("reports edits through onValueChange", () => {
    const onValueChange = vi.fn()
    render(<ComposerField onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hello" } })
    expect(onValueChange).toHaveBeenCalledWith("hello")
  })

  it("submits trimmed text on Enter and clears uncontrolled value", () => {
    const onSubmit = vi.fn()
    render(<ComposerField onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Message") as HTMLTextAreaElement
    fireEvent.change(field, { target: { value: "  ship it  " } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("ship it")
    expect(field.value).toBe("")
  })

  it("does not submit on Shift+Enter or when enterToSend is false", () => {
    const onSubmit = vi.fn()
    const { rerender } = render(<ComposerField onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Message")
    fireEvent.change(field, { target: { value: "line" } })
    fireEvent.keyDown(field, { key: "Enter", shiftKey: true })
    expect(onSubmit).not.toHaveBeenCalled()
    rerender(<ComposerField onSubmit={onSubmit} enterToSend={false} />)
    fireEvent.keyDown(screen.getByLabelText("Message"), { key: "Enter" })
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("grows its row count with newlines (auto-grow state)", () => {
    const { container } = render(<ComposerField defaultValue={"one\ntwo\nthree"} />)
    expect(container.querySelector('[data-slot="composer-field"]')?.getAttribute("data-lines")).toBe("3")
  })

  it("shows a dotmatrix counter at maxLength", () => {
    render(<ComposerField maxLength={10} defaultValue="abc" />)
    expect(screen.getByText("3/10")).toBeTruthy()
  })

  it("composerFieldVariants maps bare to a transparent in-shell field", () => {
    expect(composerFieldVariants({ variant: "bare" })).toContain("bg-transparent")
    expect(composerFieldVariants({ variant: "bare" })).toContain("resize-none")
    expect(composerFieldVariants({ variant: "bare" })).toContain("overscroll-contain")
    expect(composerFieldVariants({ variant: "bare" })).toContain("motion-reduce:transition-none")
  })

  it("tones the counter amber near the limit and rose at the limit", () => {
    const { container, rerender } = render(<ComposerField maxLength={100} defaultValue={"x".repeat(90)} />)
    let counter = container.querySelector('[data-slot="composer-field-counter"]')
    expect(counter?.getAttribute("data-near-limit")).toBe("true")
    expect(counter?.className).toContain("text-rx-amber")
    rerender(<ComposerField maxLength={10} defaultValue={"x".repeat(10)} />)
    counter = container.querySelector('[data-slot="composer-field-counter"]')
    expect(counter?.getAttribute("data-over-limit")).toBe("true")
    expect(counter?.className).toContain("text-rx-rose")
    expect(screen.getByText(/character limit reached/)).toBeTruthy()
  })
})
