import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CommentBox } from "./comment-box"
import { commentBoxVariants } from "./comment-box.variants"

afterEach(cleanup)

describe("CommentBox", () => {
  it("renders a labelled multiline field with submit", () => {
    render(<CommentBox />)
    expect(screen.getByLabelText("Comment")).toBeTruthy()
    expect(screen.getByPlaceholderText("Write a comment…")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Comment" })).toBeTruthy()
  })

  it("submits trimmed text via the button and clears", () => {
    const onSubmit = vi.fn()
    render(<CommentBox onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Comment") as HTMLTextAreaElement
    fireEvent.change(field, { target: { value: " Ship it. " } })
    fireEvent.click(screen.getByRole("button", { name: "Comment" }))
    expect(onSubmit).toHaveBeenCalledWith("Ship it.")
    expect(field.value).toBe("")
  })

  it("submits on Ctrl+Enter but not plain Enter", () => {
    const onSubmit = vi.fn()
    render(<CommentBox onSubmit={onSubmit} defaultValue="draft" />)
    const field = screen.getByLabelText("Comment")
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.keyDown(field, { key: "Enter", ctrlKey: true })
    expect(onSubmit).toHaveBeenCalledWith("draft")
  })

  it("cancel clears the draft and fires onCancel", () => {
    const onCancel = vi.fn()
    render(<CommentBox onCancel={onCancel} defaultValue="scratch that" />)
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect((screen.getByLabelText("Comment") as HTMLTextAreaElement).value).toBe("")
  })

  it("disables submit while empty and shows the counter at maxLength", () => {
    const { container, rerender } = render(<CommentBox maxLength={10} value="" onValueChange={() => {}} />)
    const root = container.querySelector('[data-slot="comment-box"]') as HTMLElement
    expect(root.getAttribute("data-state")).toBe("empty")
    expect((screen.getByRole("button", { name: "Comment" }) as HTMLButtonElement).disabled).toBe(true)
    rerender(<CommentBox maxLength={10} value="abc" onValueChange={() => {}} />)
    expect(root.getAttribute("data-state")).toBe("ready")
    expect(screen.getByText("3/10")).toBeTruthy()
    expect((screen.getByRole("button", { name: "Comment" }) as HTMLButtonElement).disabled).toBe(false)

    rerender(<CommentBox maxLength={10} value={"abcdefghij"} onValueChange={() => {}} />)
    const counter = container.querySelector('[data-slot="comment-box-counter"]') as HTMLElement
    expect(counter.getAttribute("data-state")).toBe("full")
    expect(counter.className).toContain("text-destructive")
    expect(screen.getByLabelText("Comment").className).toContain("overscroll-contain")
  })

  it("commentBoxVariants maps flush to a docked thread edge", () => {
    expect(commentBoxVariants({ variant: "flush" })).toContain("border-t")
    expect(commentBoxVariants({ variant: "inline" })).toContain("border-transparent")
  })
})
