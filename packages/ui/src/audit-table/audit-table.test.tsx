import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AuditTable } from "./audit-table"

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

  it("renders the empty state with a data-slot", () => {
    const { container } = render(<AuditTable />)
    expect(screen.getByText("No audit records.")).toBeTruthy()
    expect(container.querySelector('[data-slot="audit-table"]')).toBeTruthy()
  })
})
