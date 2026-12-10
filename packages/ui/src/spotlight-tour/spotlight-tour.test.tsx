import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SpotlightTour } from "./spotlight-tour"

afterEach(cleanup)

const STEPS = [
  { title: "Find anything", description: "Search runs by name or id.", targetLabel: "search" },
  { title: "Approve with context", description: "Blocked runs carry their evidence." },
  { title: "Ship it", description: "Deploy once checks pass." },
]

describe("SpotlightTour", () => {
  it("renders the first step with an announced progress readout", () => {
    render(<SpotlightTour steps={STEPS} />)
    expect(screen.getByText("Find anything")).toBeTruthy()
    expect(screen.getByText("Search runs by name or id.")).toBeTruthy()
    const progress = screen.getByText(/Step 01 \/ 03/)
    expect(progress.getAttribute("aria-live")).toBe("polite")
    expect(screen.getByRole("button", { name: "Go to step 2: Approve with context" })).toBeTruthy()
  })

  it("advances with Next and completes on the last step", () => {
    const onComplete = vi.fn()
    const onStepChange = vi.fn()
    render(
      <SpotlightTour steps={STEPS} onComplete={onComplete} onStepChange={onStepChange} />
    )
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByText("Approve with context")).toBeTruthy()
    expect(onStepChange).toHaveBeenCalledWith(1)
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    fireEvent.click(screen.getByRole("button", { name: "Done" }))
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Ship it")).toBeNull()
  })

  it("jumps via progress dots, goes back and supports arrow keys", () => {
    render(<SpotlightTour steps={STEPS} />)
    fireEvent.click(screen.getByRole("button", { name: "Go to step 3: Ship it" }))
    expect(screen.getByText("Ship it")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(screen.getByText("Approve with context")).toBeTruthy()

    const dialog = screen.getByRole("dialog")
    fireEvent.keyDown(dialog, { key: "ArrowRight" })
    expect(screen.getByText("Ship it")).toBeTruthy()
    fireEvent.keyDown(dialog, { key: "ArrowLeft" })
    expect(screen.getByText("Approve with context")).toBeTruthy()
  })

  it("skips via Skip tour, the X and Escape", () => {
    const onSkip = vi.fn()
    const { rerender } = render(<SpotlightTour steps={STEPS} onSkip={onSkip} />)
    fireEvent.click(screen.getByRole("button", { name: "Skip tour" }))
    expect(onSkip).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Find anything")).toBeNull()

    rerender(<SpotlightTour key="second" steps={STEPS} onSkip={onSkip} />)
    // A fresh mount re-opens from defaultOpen.
    fireEvent.click(screen.getByRole("button", { name: "Dismiss tour" }))
    expect(onSkip).toHaveBeenCalledTimes(2)

    rerender(<SpotlightTour key="third" steps={STEPS} onSkip={onSkip} />)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onSkip).toHaveBeenCalledTimes(3)
    expect(screen.queryByText("Find anything")).toBeNull()
  })

  it("is a labelled modal dialog that takes focus and stages its motion", async () => {
    render(<SpotlightTour steps={STEPS} />)
    const dialog = await screen.findByRole("dialog", { name: "Find anything" })
    expect(dialog.getAttribute("role")).toBe("dialog")

    await waitFor(() => {
      expect(document.activeElement).not.toBe(document.body)
      expect(dialog.contains(document.activeElement)).toBe(true)
    })

    const backdrop = document.querySelector('[data-slot="spotlight-tour"]')
    expect(backdrop?.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("motion-reduce:animate-none")
  })

  it("ends the tour on a backdrop press and wraps step navigation", () => {
    const onSkip = vi.fn()
    render(<SpotlightTour steps={STEPS} onSkip={onSkip} />)

    expect(screen.getByRole("group", { name: "Tour steps" }).className).toContain("flex-wrap")

    const backdrop = document.querySelector('[data-slot="spotlight-tour"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.click(backdrop)
    expect(onSkip).toHaveBeenCalledTimes(1)
  })

  it("renders nothing when closed or given no steps", () => {
    const { container, rerender } = render(<SpotlightTour steps={STEPS} open={false} />)
    expect(container.querySelector('[data-slot="spotlight-tour"]')).toBeNull()
    rerender(<SpotlightTour steps={[]} />)
    expect(container.querySelector('[data-slot="spotlight-tour"]')).toBeNull()
  })
})
