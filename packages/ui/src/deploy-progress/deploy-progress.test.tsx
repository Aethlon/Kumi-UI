import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DeployProgress } from "./deploy-progress"
import { deployProgressVariants } from "./deploy-progress.variants"
import Example from "./examples/deploy-progress"

describe("DeployProgress", () => {
  it("renders step statuses and selects a step detail", () => {
    const onSelectStep = vi.fn()
    render(<DeployProgress onSelectStep={onSelectStep} />)
    expect(screen.getByText("2/5 · 40%")).toBeTruthy()
    expect(document.querySelector('[data-slot="deploy-progress"]')?.getAttribute("data-percent")).toBe("40")
    expect(screen.getAllByText("Push image").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: /Verify health, pending/ }))
    expect(onSelectStep).toHaveBeenCalledWith(expect.objectContaining({ id: "verify" }), 3)
    expect(screen.getAllByText("PENDING").length).toBeGreaterThan(0)
  })

  it("advance button fires and disables at completion", () => {
    const onAdvance = vi.fn()
    const { rerender } = render(<DeployProgress onAdvance={onAdvance} />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step" }))
    expect(onAdvance).toHaveBeenCalledTimes(1)
    rerender(
      <DeployProgress
        onAdvance={onAdvance}
        steps={[{ id: "only", label: "Only step", status: "complete", duration: "1s" }]}
      />,
    )
    expect(screen.getByRole("button", { name: "Advance step" }).hasAttribute("disabled")).toBe(true)
    expect(deployProgressVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example advances steps and updates the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step" }))
    expect(screen.getByText(/3\/5 DONE/)).toBeTruthy()
    expect(document.querySelector('[data-slot="deploy-progress"]')?.getAttribute("data-percent")).toBe("60")
    fireEvent.click(screen.getByRole("button", { name: /Announce/ }))
    expect(screen.getByText(/SELECTED \/ ANNOUNCE/)).toBeTruthy()
  })
})
