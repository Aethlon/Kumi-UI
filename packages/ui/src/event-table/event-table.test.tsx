import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EventTable } from "./event-table"

const EVENTS = [
  { id: "v1", time: "09:58:11", kind: "created" as const, title: "Project created", actor: "jenit" },
  { id: "v2", time: "10:01:45", kind: "deploy" as const, title: "Release promoted", detail: "8 services" },
]

describe("EventTable", () => {
  it("renders kind badges, titles and details", () => {
    render(<EventTable events={EVENTS} />)
    expect(screen.getByText("created")).toBeTruthy()
    expect(screen.getByText("deploy")).toBeTruthy()
    expect(screen.getByText("Project created")).toBeTruthy()
    expect(screen.getByText("8 services")).toBeTruthy()
  })

  it("reverses order when newestFirst is set", () => {
    render(<EventTable events={EVENTS} newestFirst />)
    const rows = screen.getAllByRole("row")
    expect(rows[1].textContent).toContain("Release promoted")
  })

  it("stages body rows in with the list entrance", () => {
    const { container } = render(<EventTable events={EVENTS} />)
    expect(container.querySelector('[data-slot="table-body"]')?.className).toContain("s02-list-in")
  })

  it("renders the empty state with a data-slot", () => {
    const { container } = render(<EventTable />)
    expect(screen.getByText("No events.")).toBeTruthy()
    expect(container.querySelector('[data-slot="event-table"]')).toBeTruthy()
  })
})
