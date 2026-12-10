import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BuildLog } from "./build-log"
import { buildLogVariants } from "./build-log.variants"
import Example from "./examples/build-log"

describe("BuildLog", () => {
  it("renders steps, durations and the completion summary", () => {
    render(
      <BuildLog
        steps={[
          { id: "a", label: "Compile", status: "done", durationMs: 820 },
          { id: "b", label: "Test", status: "running" },
          { id: "c", label: "Deploy", status: "failed", durationMs: 2400 },
        ]}
      />,
    )
    expect(screen.getByText("1/3 · 3.2s")).toBeTruthy()
    expect(screen.getByText("820ms")).toBeTruthy()
    expect(screen.getByText("Compile")).toBeTruthy()
    expect(screen.getAllByText(/(failed)/).length).toBeGreaterThan(0)
  })

  it("calls onStepClick for a step row", () => {
    const onStepClick = vi.fn()
    render(<BuildLog steps={[{ id: "a", label: "Compile", status: "done" }]} onStepClick={onStepClick} />)
    fireEvent.click(screen.getByRole("button", { name: /Compile/ }))
    expect(onStepClick).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
  })

  it("exposes token-only variants", () => {
    expect(buildLogVariants({ variant: "default" })).toContain("rounded-2xl")
    expect(buildLogVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("BuildLogExample", () => {
  it("advances the running step to done", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step" }))
    expect(screen.getByText(/2\/5/)).toBeTruthy()
  })
})
