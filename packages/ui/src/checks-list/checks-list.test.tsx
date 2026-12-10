import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChecksList } from "./checks-list"
import { ChecksListExample } from "./examples/checks-list"

describe("ChecksList", () => {
  it("renders check rows with durations, links, and a summary", () => {
    render(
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
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ChecksList checks={[]} />)
    expect(container.querySelector('[data-slot="checks-list"]')).toBeTruthy()
    expect(screen.getByText(/No checks reported yet/)).toBeTruthy()
  })

  it("finishes all checks from the interactive example", () => {
    render(<ChecksListExample />)
    expect(screen.getByText("2/4 PASSED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Finish running checks" }))
    expect(screen.getByText("4/4 PASSED")).toBeTruthy()
  })
})
