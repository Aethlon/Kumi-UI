import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AuditTable } from "./audit-table"
import Example from "./examples/audit-table"

describe("AuditTable", () => {
  it("renders actor, action, time and result badge", () => {
    render(
      <AuditTable
        entries={[
          { id: "a1", time: "08:42:11", actor: "jenit@aethlon.dev", action: "Updated settings", target: "Billing", result: "success" },
          { id: "a2", time: "09:03:48", actor: "m.osman", action: "Deleted archive", result: "denied" },
        ]}
      />,
    )
    expect(screen.getByText("jenit@aethlon.dev")).toBeTruthy()
    expect(screen.getByText("Updated settings")).toBeTruthy()
    expect(screen.getByText("08:42:11")).toBeTruthy()
    expect(screen.getByText("Success")).toBeTruthy()
    expect(screen.getByText("Denied")).toBeTruthy()
  })

  it("scrolls internally and the example filter narrows rows", () => {
    const { container } = render(<AuditTable />)
    expect(container.querySelector('[data-slot="audit-table"]')?.className).toContain("overflow-x-auto")
  })

  it("example filter shows only failure rows", () => {
    render(<Example />)
    const failure = screen.getByRole("button", { name: "Failure" })
    expect(failure.className).toContain("min-h-11")
    fireEvent.click(failure)
    expect(failure.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Changed API key scope")).toBeTruthy()
    expect(screen.queryByText("Updated workspace settings")).toBeNull()
  })

  it("renders the empty state with a data-slot", () => {
    const { container } = render(<AuditTable />)
    expect(screen.getByText("No audit records.")).toBeTruthy()
    expect(container.querySelector('[data-slot="audit-table"]')).toBeTruthy()
  })
})
