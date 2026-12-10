import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmailComposer } from "./email-composer"

describe("EmailComposer", () => {
  it("disables Send until a valid recipient and body exist", () => {
    render(<EmailComposer />)
    const send = screen.getByRole("button", { name: /Send/ }) as HTMLButtonElement
    expect(send.disabled).toBe(true)
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "mara@example.com" } })
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "See attached." } })
    expect((screen.getByRole("button", { name: /Send/ }) as HTMLButtonElement).disabled).toBe(false)
  })

  it("submits trimmed fields and saves drafts", () => {
    const onSubmit = vi.fn()
    const onSaveDraft = vi.fn()
    render(<EmailComposer onSubmit={onSubmit} onSaveDraft={onSaveDraft} />)
    fireEvent.change(screen.getByLabelText("To"), { target: { value: " mara@example.com " } })
    fireEvent.change(screen.getByLabelText("Subject"), { target: { value: " Deploy " } })
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: " Window confirmed. " } })
    fireEvent.click(screen.getByRole("button", { name: /Save draft/ }))
    expect(onSaveDraft).toHaveBeenCalledWith({ to: "mara@example.com", subject: "Deploy", body: "Window confirmed." })
    fireEvent.click(screen.getByRole("button", { name: /^Send/ }))
    expect(onSubmit).toHaveBeenCalledWith({ to: "mara@example.com", subject: "Deploy", body: "Window confirmed." })
  })

  it("shows an error for an invalid recipient after blur", () => {
    render(<EmailComposer />)
    const to = screen.getByLabelText("To")
    fireEvent.change(to, { target: { value: "not-an-email" } })
    fireEvent.blur(to)
    expect(screen.getByRole("alert")).toBeTruthy()
  })
})
