import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OnboardingOverlay } from "./onboarding-overlay"

afterEach(cleanup)

describe("OnboardingOverlay", () => {
  it("renders eyebrow, title, description and highlights", () => {
    render(
      <OnboardingOverlay
        eyebrow="Welcome"
        title="Your workspace is ready"
        description="Three things get you started."
        highlights={["Connect a runner", "Invite the crew"]}
      />
    )
    expect(screen.getByText("Welcome")).toBeTruthy()
    expect(screen.getByText("Your workspace is ready")).toBeTruthy()
    expect(screen.getByText("Three things get you started.")).toBeTruthy()
    expect(screen.getByText("Connect a runner")).toBeTruthy()
    expect(screen.getByText("Invite the crew")).toBeTruthy()
    expect(screen.getByRole("dialog")).toBeTruthy()
  })

  it("applies the brand edge to the card", () => {
    render(<OnboardingOverlay variant="brand" title="Branded welcome" />)
    const panel = document.querySelector('[data-slot="onboarding-overlay-panel"]')
    expect(panel?.className).toContain("border-brand/45")
  })

  it("runs the primary action, dismisses and reports it", () => {
    const onPrimaryAction = vi.fn()
    const onDismiss = vi.fn()
    render(
      <OnboardingOverlay
        title="Start here"
        primaryActionLabel="Begin setup"
        onPrimaryAction={onPrimaryAction}
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Begin setup" }))
    expect(onPrimaryAction).toHaveBeenCalledTimes(1)
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Start here")).toBeNull()
  })

  it("runs the secondary action and the X dismiss", () => {
    const onSecondaryAction = vi.fn()
    const onDismiss = vi.fn()
    const { rerender } = render(
      <OnboardingOverlay
        title="With secondary"
        secondaryActionLabel="Skip for now"
        onSecondaryAction={onSecondaryAction}
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Skip for now" }))
    expect(onSecondaryAction).toHaveBeenCalledTimes(1)
    expect(onDismiss).toHaveBeenCalledTimes(1)

    rerender(<OnboardingOverlay open title="Closable" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: "Dismiss welcome" }))
    expect(onDismiss).toHaveBeenCalledTimes(2)
    // Controlled: the caller owns visibility.
    expect(screen.getByText("Closable")).toBeTruthy()
  })

  it("renders nothing when closed", () => {
    const { container } = render(<OnboardingOverlay open={false} title="Hidden" />)
    expect(container.querySelector('[data-slot="onboarding-overlay"]')).toBeNull()
  })

  it("closes on Escape through the dialog and reports the dismissal", () => {
    const onDismiss = vi.fn()
    render(<OnboardingOverlay title="Escapable" onDismiss={onDismiss} />)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it("dismisses on a backdrop press", () => {
    const onDismiss = vi.fn()
    render(<OnboardingOverlay title="Tap out" onDismiss={onDismiss} />)
    const backdrop = document.querySelector('[data-slot="onboarding-overlay"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.click(backdrop)
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it("is a labelled modal dialog that takes focus and stages its motion", async () => {
    render(<OnboardingOverlay title="Focused welcome" description="Staged." />)
    const dialog = await screen.findByRole("dialog", { name: "Focused welcome" })
    await waitFor(() => {
      expect(document.activeElement).not.toBe(document.body)
      expect(dialog.contains(document.activeElement)).toBe(true)
    })
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(document.querySelector('[data-slot="onboarding-overlay"]')?.className).toContain(
      "motion-reduce:animate-none",
    )
  })
})
