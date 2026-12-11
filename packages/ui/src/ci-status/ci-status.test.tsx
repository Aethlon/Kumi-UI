import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CiStatus } from "./ci-status"
import { CiStatusExample } from "./examples/ci-status"

describe("CiStatus", () => {
  it("renders pipeline, status pill, branch, commit, and run link", () => {
    render(
      <CiStatus
        pipeline="Build & test"
        status="success"
        branch="feat/bundle-budget"
        commit="a3f9c21"
        durationLabel="4m 12s"
        href="#ci-run-4821"
      />,
    )
    expect(screen.getByText("Build & test")).toBeTruthy()
    expect(screen.getByText("Passed")).toBeTruthy()
    expect(screen.getByText("feat/bundle-budget")).toBeTruthy()
    expect(screen.getByText("a3f9c21")).toBeTruthy()
    const link = screen.getByRole("link", { name: "View Build & test run" })
    expect(link.getAttribute("href")).toBe("#ci-run-4821")
  })

  it("exposes a data-slot with the raw status", () => {
    const { container } = render(<CiStatus status="failure" />)
    const root = container.querySelector('[data-slot="ci-status"]')
    expect(root?.getAttribute("data-status")).toBe("failure")
    expect(screen.getByText("Failed")).toBeTruthy()
    expect(screen.queryByRole("link")).toBeNull()
  })

  it("all-passed summary word prints with the emerald tone", () => {
    render(<CiStatus status="success" />)
    expect(screen.getByText("Passed").parentElement?.className).toContain("text-rx-emerald")
  })

  it("living example starts running, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<CiStatusExample />)
    expect(screen.getAllByText("Running").length).toBeGreaterThan(0)
    expect(container.querySelector('[data-slot="ci-status"]')?.getAttribute("data-status")).toBe("running")
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
