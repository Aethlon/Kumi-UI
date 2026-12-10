import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Wizard } from "./wizard"
import WizardDemo from "./examples/wizard"

const STEPS = [{ title: "Workspace" }, { title: "Relay" }, { title: "Review" }]

function Harness({ onComplete }: { onComplete?: () => void }) {
  return (
    <Wizard steps={STEPS} onComplete={onComplete}>
      {(step) => <p>Body {step + 1}</p>}
    </Wizard>
  )
}

describe("Wizard", () => {
  it("moves between steps and swaps the panel with motion", () => {
    const { container } = render(<Harness />)
    expect(screen.getByText("Body 1")).toBeTruthy()
    expect(container.querySelector('[aria-current="step"]')?.textContent).toContain("Workspace")
    expect(container.querySelector('[data-motion="step-swap"]')).toBeTruthy()
    expect(container.querySelector('[data-motion="step-swap"]')?.className).toContain("motion-reduce:animate-none")
    expect(screen.getByRole("button", { name: "Back" })).toHaveProperty("disabled", true)

    fireEvent.click(screen.getByRole("button", { name: "Next" }))

    expect(screen.getByText("Body 2")).toBeTruthy()
    expect(container.querySelector('[data-connector="filled"]')).toBeTruthy()
    expect(container.querySelector('[aria-current="step"]')?.textContent).toContain("Relay")
    expect(container.querySelector('[data-slot="wizard"]')?.textContent).toContain("STEP 2 / 3")
  })

  it("goes back and finishes on the last step", () => {
    const onComplete = vi.fn()
    render(<Harness onComplete={onComplete} />)
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(screen.getByText("Body 1")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    fireEvent.click(screen.getByRole("button", { name: "Finish" }))
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("supports a controlled step", () => {
    const onStepChange = vi.fn()
    render(
      <Wizard steps={STEPS} step={2} onStepChange={onStepChange}>
        {(step) => <p>Controlled {step}</p>}
      </Wizard>,
    )
    expect(screen.getByText("Controlled 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(onStepChange).toHaveBeenCalledWith(1)
  })

  it("renders the interactive example and advances it", () => {
    render(<WizardDemo />)
    expect(screen.getByText(/Name the workspace/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByText(/Connect relay-07/)).toBeTruthy()
  })
})
