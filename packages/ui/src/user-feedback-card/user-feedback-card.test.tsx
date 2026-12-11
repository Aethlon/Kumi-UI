/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { UserFeedbackCard } from "./user-feedback-card"
import Example from "./examples/user-feedback-card"

const Story = () => <Example />

describe("user-feedback-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("keeps submit disabled until a star is picked, then submits and undoes", async () => {
    const onSubmit = vi.fn()
    const onUndo = vi.fn()
    render(<UserFeedbackCard prompt="How was this?" onSubmit={onSubmit} onUndo={onUndo} />)

    const submit = screen.getByRole("button", { name: "Send feedback" })
    expect((submit as HTMLButtonElement).disabled).toBe(true)
    expect(screen.getByText("RATING REQUIRED")).toBeTruthy()

    fireEvent.click(screen.getByRole("radio", { name: "4 of 5" }))
    expect((submit as HTMLButtonElement).disabled).toBe(false)
    expect(screen.getByText("4/5 SELECTED")).toBeTruthy()

    fireEvent.change(screen.getByLabelText("Feedback comment"), {
      target: { value: "Clear and fast." },
    })
    fireEvent.click(submit)
    expect(onSubmit).toHaveBeenCalledWith(4, "Clear and fast.")
    expect(await screen.findByText("Thanks for the feedback")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(await screen.findByRole("button", { name: "Send feedback" })).toBeTruthy()
    expect(screen.getByText("4/5 SELECTED")).toBeTruthy()
  })

  it("prefills from defaultRating and defaultComment", () => {
    render(<UserFeedbackCard defaultRating={5} defaultComment="Exactly what I needed." />)
    expect((screen.getByRole("button", { name: "Send feedback" }) as HTMLButtonElement).disabled).toBe(false)
    expect(screen.getByText("5/5 SELECTED")).toBeTruthy()
    expect((screen.getByLabelText("Feedback comment") as HTMLTextAreaElement).value).toBe(
      "Exactly what I needed.",
    )
  })
})
