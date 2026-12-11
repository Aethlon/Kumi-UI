/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import Example from "./examples/table"
import { Table, TableBody, TableCell, TableRow } from "./table"

const Story = () => <Example />

describe("table", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("marks clickable rows as interactive with a press tint", () => {
    const onClick = vi.fn()
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow onClick={onClick}>
            <TableCell>Clickable</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Static</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    )
    const rows = container.querySelectorAll('[data-slot="table-row"]')
    expect(rows[0]?.getAttribute("data-interactive")).toBe("true")
    expect(rows[0]?.className).toContain("cursor-pointer")
    expect(rows[0]?.className).toContain("active:bg-accent/60")
    expect(rows[1]?.getAttribute("data-interactive")).toBeNull()
    fireEvent.click(rows[0] as Element)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("selects a relay row in the living example", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    const row = screen.getByText("Lathe spindle").closest("tr")
    expect(row?.getAttribute("data-state")).toBeNull()
    fireEvent.click(row as Element)
    expect(row?.getAttribute("data-state")).toBe("selected")
    expect(container.textContent).toContain("SELECTED USR-2291")
  })
})
