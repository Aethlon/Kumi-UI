import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CoderPanel } from "./coder-panel"
import { CoderPanelExample } from "./examples/coder-panel"

describe("CoderPanel", () => {
  it("renders file edits with diff counts and exposes a data-slot", () => {
    const { container } = render(
      <CoderPanel
        files={[
          { id: "f1", path: "src/pricing/round.ts", additions: 12, deletions: 3, status: "running", summary: "Half-up rounding" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="coder-panel"]')).toBeTruthy()
    expect(screen.getByText("src/pricing/round.ts")).toBeTruthy()
    expect(container.textContent).toContain("+12")
    expect(container.textContent).toContain("-3")
  })

  it("shows an empty state when there are no file edits", () => {
    render(<CoderPanel files={[]} />)
    expect(screen.getByText("No file edits yet.")).toBeTruthy()
  })

  it("advances a file status from the interactive example", () => {
    render(<CoderPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance file src/pricing/totals.ts" }))
    expect(screen.getAllByText("Editing").length).toBeGreaterThan(1)
  })
})
