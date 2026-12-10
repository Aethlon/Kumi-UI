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

  it("staggers file rows and keeps the advance control a 44px touch target", () => {
    const { container } = render(
      <CoderPanel
        files={[
          { id: "f1", path: "a.ts", additions: 1, deletions: 0, status: "done" },
          { id: "f2", path: "b.ts", additions: 2, deletions: 1, status: "running" },
        ]}
        onAdvanceFile={() => {}}
      />,
    )
    const rows = Array.from(container.querySelectorAll("ul > li")) as HTMLElement[]
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")

    const advance = screen.getByRole("button", { name: "Advance file b.ts" })
    expect(advance.className).toContain("size-11")
    expect(advance.className).toContain("active:scale-[0.96]")
  })

  it("tracks file status on the row for tone transitions", () => {
    const { container } = render(
      <CoderPanel files={[{ id: "f1", path: "a.ts", additions: 1, deletions: 0, status: "failed" }]} />,
    )
    const row = container.querySelector("ul > li") as HTMLElement
    expect(row.dataset.status).toBe("failed")
    expect(row.querySelector('[data-slot="agent-status-pill"]')?.getAttribute("data-status")).toBe("failed")
  })
})
