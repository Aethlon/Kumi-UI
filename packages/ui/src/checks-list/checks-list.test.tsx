import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChecksList } from "./checks-list"
import { ChecksListExample } from "./examples/checks-list"

describe("ChecksList", () => {
  it("renders check rows with durations, links, and a summary", () => {
    const { container } = render(
      <ChecksList
        checks={[
          { id: "build", label: "Build", status: "success", durationLabel: "2m 03s", href: "#check-build" },
          { id: "lint", label: "Lint", status: "failure", durationLabel: "0m 31s" },
        ]}
      />,
    )
    expect(screen.getByText("1/2 PASSED")).toBeTruthy()
    const link = screen.getByRole("link", { name: /Build: Passed/ })
    expect(link.getAttribute("href")).toBe("#check-build")
    expect(screen.getByText("Lint")).toBeTruthy()
    expect(screen.getByText(/1 FAILING/)).toBeTruthy()
    expect(container.querySelector('[data-status="failure"]')?.textContent).toContain("Lint")
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ChecksList checks={[]} />)
    expect(container.querySelector('[data-slot="checks-list"]')).toBeTruthy()
    expect(screen.getByText(/No checks reported yet/)).toBeTruthy()
  })

  it("living example starts mid-run, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<ChecksListExample />)
    expect(screen.getByText("2/4 PASSED")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
