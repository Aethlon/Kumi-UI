import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Questionnaire } from "./questionnaire"
import Example from "./examples/questionnaire"

describe("Questionnaire", () => {
  it("renders its canonical example at the first question", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="questionnaire"]')).toBeTruthy()
    expect(screen.getByText("Question 1 of 3")).toBeTruthy()
    expect(screen.getByText("How large is your team?")).toBeTruthy()
  })

  it("blocks advancing past an unanswered required question", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByText("Please answer this question to continue.")).toBeTruthy()
    expect(screen.getByText("Question 1 of 3")).toBeTruthy()
  })

  it("walks through every step and summarizes the answers", () => {
    render(<Example />)
    fireEvent.click(screen.getByLabelText("Small team (2–10)"))
    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByText("Question 2 of 3")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "4" }))
    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByText("Question 3 of 3")).toBeTruthy()

    fireEvent.change(screen.getByLabelText("Anything else we should know?"), {
      target: { value: "Fast rollout" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Submit answers/ }))

    expect(screen.getByText("Thanks — your answers are in")).toBeTruthy()
    expect(screen.getByText("Small team (2–10)")).toBeTruthy()
    expect(screen.getByText("4 / 5")).toBeTruthy()
    expect(screen.getByText("Fast rollout")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Start again" }))
    expect(screen.getByText("Question 1 of 3")).toBeTruthy()
  })

  it("navigates back to earlier questions", () => {
    render(<Example />)
    fireEvent.click(screen.getByLabelText("Just me"))
    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByText("Question 2 of 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Back/ }))
    expect(screen.getByText("Question 1 of 3")).toBeTruthy()
    expect((screen.getByLabelText("Just me") as HTMLInputElement).checked).toBe(true)
  })

  it("stages step content, marks the selected option, and pops the error in", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("fieldset")?.className).toContain("s02-list-in")
    const option = container.querySelector('[data-option-value="small"]')
    expect(option?.className).toContain("min-h-11")
    expect(option?.className).toContain("focus-within:ring-3")
    expect(option?.getAttribute("data-selected")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByRole("alert").className).toContain("s02-pop-in")

    fireEvent.click(screen.getByLabelText("Small team (2–10)"))
    expect(option?.getAttribute("data-selected")).toBe("true")
    expect(option?.className).toContain("ring-brand/40")
  })

  it("gives rating answers 44px coarse targets and press feedback", () => {
    render(<Example />)
    fireEvent.click(screen.getByLabelText("Just me"))
    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    const rating = screen.getByRole("button", { name: "4" })
    expect(rating.className).toContain("pointer-coarse:min-h-11")
    expect(rating.className).toContain("pointer-coarse:min-w-11")
    expect(rating.className).toContain("active:scale-[0.95]")
    expect(rating.getAttribute("data-rating-value")).toBe("4")
  })

  it("reports answers through onSubmit", () => {
    const answers: Record<string, string> = {}
    render(
      <Questionnaire
        questions={[{ id: "pick", label: "Pick one", type: "single", options: [{ value: "a", label: "Option A" }] }]}
        onSubmit={(value) => Object.assign(answers, value)}
      />,
    )
    fireEvent.click(screen.getByLabelText("Option A"))
    fireEvent.click(screen.getByRole("button", { name: /Submit answers/ }))
    expect(answers).toEqual({ pick: "a" })
  })
})
