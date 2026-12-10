import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReplyBox } from "./reply-box"

describe("ReplyBox", () => {
  it("renders the quoted message and reply field", () => {
    render(<ReplyBox quotedAuthor="Mara Voss" quotedText="Confirm the deploy window?" quotedTime="08:42" />)
    expect(screen.getByText("Mara Voss")).toBeTruthy()
    expect(screen.getByText("Confirm the deploy window?")).toBeTruthy()
    expect(screen.getByLabelText("Prompt")).toBeTruthy()
  })

  it("submits the trimmed reply", () => {
    const onSubmit = vi.fn()
    render(<ReplyBox quotedAuthor="Mara" quotedText="quoted" onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Ship it" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("Ship it")
  })

  it("removes the quote and cancels on request", () => {
    const onQuoteRemove = vi.fn()
    const onCancel = vi.fn()
    render(<ReplyBox quotedAuthor="Mara" quotedText="quoted" onQuoteRemove={onQuoteRemove} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove quoted message" }))
    expect(onQuoteRemove).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})
