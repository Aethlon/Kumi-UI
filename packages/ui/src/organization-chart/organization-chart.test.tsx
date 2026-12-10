import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OrganizationChart, type OrgChartNode } from "./organization-chart"

const root: OrgChartNode = {
  id: "ceo",
  name: "Ada Lovelace",
  role: "Chief Executive",
  tone: "brand",
  children: [
    {
      id: "eng",
      name: "Grace Hopper",
      role: "VP Engineering",
      meta: "12 reports",
      tone: "sky",
      children: [
        { id: "lin", name: "Lin Torres", role: "Staff Engineer", tone: "emerald" },
      ],
    },
    { id: "ops", name: "Sam Okafor", role: "VP Operations", tone: "amber" },
  ],
}

describe("OrganizationChart", () => {
  it("renders every person as a selectable node", () => {
    render(<OrganizationChart root={root} />)
    expect(screen.getByRole("button", { name: /Ada Lovelace/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Grace Hopper/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Lin Torres/ })).toBeTruthy()
  })

  it("selects on click and reports the node", () => {
    const onSelectionChange = vi.fn()
    const { container } = render(
      <OrganizationChart root={root} onSelectionChange={onSelectionChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Lin Torres/ }))
    expect(onSelectionChange).toHaveBeenCalledWith(
      "lin",
      expect.objectContaining({ name: "Lin Torres" }),
    )
    expect(screen.getByRole("button", { name: /Lin Torres/ }).getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector("p[aria-live]")?.textContent).toContain(
      "Lin Torres · Staff Engineer",
    )
  })

  it("supports controlled selection", () => {
    render(<OrganizationChart root={root} selectedId="ops" />)
    expect(screen.getByRole("button", { name: /Sam Okafor/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Ada Lovelace/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("renders an empty state without a root name", () => {
    const { container } = render(
      <OrganizationChart root={{ id: "x", name: "" }} />,
    )
    expect(container.querySelector('[data-slot="organization-chart"]')?.textContent).toContain(
      "No organization data",
    )
  })
})
