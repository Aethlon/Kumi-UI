import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunDetail } from "./run-detail"
import { runDetailVariants } from "./run-detail.variants"
import Example from "./examples/run-detail"

const RUN = {
  id: "#4821",
  title: "Theme toggles wiring",
  status: "running" as const,
  summary: "Wiring the theme toggles into settings.",
  progress: 62,
  startedAt: "08:42",
  duration: "03:12",
  steps: "3 / 5",
  tokens: 18420,
  cost: "$0.42",
  model: "Sentinel-2",
}

describe("RunDetail", () => {
  it("renders summary, progress and the meta grid", () => {
    const { container } = render(<RunDetail run={RUN} />)
    const root = container.querySelector('[data-slot="run-detail"]')
    expect(root?.getAttribute("data-status")).toBe("running")
    expect(screen.getByText("Wiring the theme toggles into settings.")).toBeTruthy()
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("18,420")).toBeTruthy()
    expect(screen.getByText("Sentinel-2")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("renders the meta grid from only the fields that are set", () => {
    render(<RunDetail run={{ title: "Bare run", status: "queued" }} />)
    expect(screen.getByText("Bare run")).toBeTruthy()
    expect(screen.getByText("Queued")).toBeTruthy()
    expect(screen.queryByText("Tokens")).toBeNull()
  })

  it("shows the failure callout only for failed runs with an error", () => {
    render(
      <RunDetail run={{ ...RUN, status: "failed", error: "Step 4 timed out after 120s" }} />,
    )
    expect(screen.getByRole("alert")).toBeTruthy()
    expect(screen.getByText("Step 4 timed out after 120s")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(runDetailVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

describe("RunDetailExample", () => {
  it("advances progress, then fails the run from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Advance progress" }))
    expect(screen.getByText("81%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Simulate failure" }))
    expect(screen.getByText("Step 4 timed out after 120s")).toBeTruthy()
  })
})
