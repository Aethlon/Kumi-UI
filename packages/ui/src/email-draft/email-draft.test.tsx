import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmailDraft } from "./email-draft"
import Example from "./examples/email-draft"

describe("email-draft", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("cycles the recipient when the TO line is pressed", () => {
    render(<EmailDraft recipients={["a@x.dev", "b@x.dev"]} initialAttachments={[]} />)
    const to = screen.getByRole("button", { name: /TO:/ })
    expect(to.textContent).toContain("a@x.dev")
    expect(to.className).toContain("focus-visible:ring-3")
    fireEvent.click(to)
    expect(to.textContent).toContain("b@x.dev")
  })

  it("marks the active tone with aria-pressed and press polish", () => {
    render(<EmailDraft initialAttachments={[]} />)
    const warm = screen.getByRole("button", { name: "Warm" })
    expect(warm.getAttribute("aria-pressed")).toBe("false")
    expect(warm.className).toContain("min-h-11")
    expect(warm.className).toContain("active:scale-[0.98]")
    fireEvent.click(warm)
    expect(warm.getAttribute("aria-pressed")).toBe("true")
  })

  it("removes an attachment through its labelled control", () => {
    render(<EmailDraft initialAttachments={["trace.json"]} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove trace.json" }))
    expect(screen.queryByText("trace.json")).toBeNull()
  })

  it("sends, stages the sent state in, and undoes back to editing", () => {
    const onSend = vi.fn()
    const { container } = render(<EmailDraft onSend={onSend} initialAttachments={[]} />)
    fireEvent.click(screen.getByRole("button", { name: /send/i }))
    expect(onSend).toHaveBeenCalledTimes(1)

    const sent = container.querySelector('[data-slot="email-draft"]')
    expect(sent?.getAttribute("data-state")).toBe("sent")
    expect(sent?.getAttribute("role")).toBe("status")
    expect(sent?.className).toContain("s02-pop-in")
    expect(screen.getByText(/Sent to/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /undo/i }))
    expect(screen.getByLabelText("Email body")).toBeTruthy()
  })

  it("discards with its printed outcome", () => {
    const { container } = render(<EmailDraft initialAttachments={[]} />)
    fireEvent.click(screen.getByRole("button", { name: /discard/i }))
    expect(container.querySelector('[data-slot="email-draft"]')?.getAttribute("data-state")).toBe("discarded")
    expect(screen.getByText("Draft discarded")).toBeTruthy()
  })
})
