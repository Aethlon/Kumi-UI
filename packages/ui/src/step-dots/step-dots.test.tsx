import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepDots } from "./step-dots"
import type { StepDotsStep } from "./step-dots.types"

const STEPS: StepDotsStep[] = [
  { id: "queuing", label: "Queuing", description: "Waiting for a free engine slot." },
  { id: "asking", label: "Asking engines", description: "Sending the question to each engine." },
  { id: "claims", label: "Checking claims", description: "Cross-checking sourced claims." },
  { id: "report", label: "Report ready", description: "The cited report is ready." },
]

function classNamesWithin(element: Element) {
  return Array.from(element.querySelectorAll("span")).map((span) => span.className)
}

describe("StepDots", () => {
  it("renders step labels", () => {
    render(<StepDots steps={STEPS} current={1} onStepChange={vi.fn()} />)
    expect(screen.getByText("Queuing")).toBeTruthy()
    expect(screen.getByText("Asking engines")).toBeTruthy()
    expect(screen.getByText("Checking claims")).toBeTruthy()
    expect(screen.getByText("Report ready")).toBeTruthy()
  })

  it("exposes aria-current and stateful labels on step buttons", () => {
    render(<StepDots steps={STEPS} current={1} onStepChange={vi.fn()} />)
    const current = screen.getByRole("button", { name: "Asking engines, current step" })
    expect(current.getAttribute("aria-current")).toBe("step")
    expect(screen.getByRole("button", { name: "Queuing, completed" }).getAttribute("aria-current")).toBeNull()
    expect(screen.getByRole("button", { name: "Checking claims, upcoming" }).getAttribute("aria-current")).toBeNull()
    expect(screen.getByRole("button", { name: "Report ready, upcoming" })).toBeTruthy()
  })

  it("fires onStepChange with the index when a step is clicked", () => {
    const onStepChange = vi.fn()
    render(<StepDots steps={STEPS} current={1} onStepChange={onStepChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Checking claims, upcoming" }))
    expect(onStepChange).toHaveBeenCalledTimes(1)
    expect(onStepChange).toHaveBeenCalledWith(2)
  })

  it("advances selection with ArrowRight on the container", () => {
    const onStepChange = vi.fn()
    const { container } = render(<StepDots steps={STEPS} current={1} onStepChange={onStepChange} />)
    const root = container.querySelector('[data-slot="step-dots"]')
    expect(root).toBeTruthy()
    fireEvent.keyDown(root as Element, { key: "ArrowRight" })
    expect(onStepChange).toHaveBeenCalledWith(2)
  })

  it("moves selection back with ArrowLeft from a step button", () => {
    const onStepChange = vi.fn()
    render(<StepDots steps={STEPS} current={1} onStepChange={onStepChange} />)
    fireEvent.keyDown(screen.getByRole("button", { name: "Asking engines, current step" }), {
      key: "ArrowLeft",
    })
    expect(onStepChange).toHaveBeenCalledWith(0)
  })

  it("tones done, current and upcoming dot clusters", () => {
    render(<StepDots steps={STEPS} current={1} onStepChange={vi.fn()} />)
    const doneClasses = classNamesWithin(screen.getByRole("button", { name: "Queuing, completed" }))
    expect(doneClasses.some((name) => name.includes("bg-rx-emerald"))).toBe(true)

    const currentClasses = classNamesWithin(
      screen.getByRole("button", { name: "Asking engines, current step" }),
    )
    expect(currentClasses.some((name) => name.includes("bg-brand"))).toBe(true)

    const upcomingClasses = classNamesWithin(
      screen.getByRole("button", { name: "Checking claims, upcoming" }),
    )
    expect(upcomingClasses.some((name) => name.includes("bg-foreground/15"))).toBe(true)
  })

  it("disables non-current steps when no handler is provided", () => {
    render(<StepDots steps={STEPS} current={1} />)
    expect((screen.getByRole("button", { name: "Queuing, completed" }) as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: "Asking engines, current step" }) as HTMLButtonElement).disabled).toBe(
      false,
    )
  })

  it("renders nothing when steps is empty", () => {
    const { container } = render(<StepDots steps={[]} current={0} />)
    expect(container.querySelector('[data-slot="step-dots"]')).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StepDots steps={STEPS} current={0} onStepChange={vi.fn()} />)
    expect(container.querySelector('[data-slot="step-dots"]')).toBeTruthy()
  })
})
