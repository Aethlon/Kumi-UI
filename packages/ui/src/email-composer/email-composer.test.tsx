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

  it("reveals the recipient error inline with wired aria and a rose dot", () => {
    render(<EmailComposer />)
    const to = screen.getByLabelText("To")
    fireEvent.change(to, { target: { value: "not-an-email" } })
    fireEvent.blur(to)

    const error = screen.getByRole("alert")
    expect(to.getAttribute("aria-invalid")).toBe("true")
    expect(to.getAttribute("aria-describedby")).toBe(error.id)
    expect(error.textContent).toContain("Enter a valid email address.")
    expect(error.querySelector(".bg-rx-rose")).toBeTruthy()

    const reveal = error.parentElement?.parentElement
    expect(reveal?.className).toContain("grid-rows-[1fr]")
    expect(reveal?.className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal?.className).toContain("motion-reduce:transition-none")
  })

  it("prints the recipient state beside a hued dot", () => {
    const first = render(<EmailComposer />)
    expect(screen.getByText("RECIPIENT REQUIRED")).toBeTruthy()
    expect(screen.getByText("RECIPIENT REQUIRED").className).toContain("s02-reveal")
    expect(first.container.querySelector('[class*="bg-muted-foreground"]')).toBeTruthy()
    first.unmount()

    const second = render(<EmailComposer defaultTo="mara@example.com" />)
    expect(screen.getByText("READY TO SEND")).toBeTruthy()
    expect(second.container.querySelector(".bg-rx-emerald")).toBeTruthy()
  })
})
