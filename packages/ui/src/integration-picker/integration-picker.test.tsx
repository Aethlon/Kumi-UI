import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { IntegrationPicker } from "./integration-picker"
import Example from "./examples/integration-picker"

const ITEMS = [
  {
    id: "slack",
    name: "Slack",
    category: "Communication",
    connected: true,
    description: "Post run summaries and alerts to a channel.",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Developer",
    description: "Link pull requests to tasks automatically.",
  },
  {
    id: "notion",
    name: "Notion",
    category: "Docs",
    description: "Attach specs and meeting notes to projects.",
  },
]

describe("IntegrationPicker", () => {
  it("renders the living example statically under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getAllByText("Slack").length).toBeGreaterThan(0)
    const detail = container.querySelector('[data-slot="integration-detail"]')
    expect(detail?.textContent).toContain("Connected")
  })

  it("connects an integration, marks it pressed and shows the emerald status word", () => {
    render(<IntegrationPicker integrations={ITEMS} defaultSelectedId="github" />)
    // GitHub is the first "Connect" button (Slack starts connected).
    const connect = screen.getAllByRole("button", { name: "Connect" })[0]
    expect(connect).toBeTruthy()
    fireEvent.click(connect as HTMLElement)
    const row = screen.getAllByText("GitHub")[0]?.closest("li")
    const toggled = row?.querySelectorAll("button")[1]
    expect(toggled?.getAttribute("aria-pressed")).toBe("true")
    expect(toggled?.textContent).toContain("Connected")
    const detail = document.querySelector('[data-slot="integration-detail"]')
    expect(detail?.textContent).toContain("GitHub")
    expect(detail?.textContent).toContain("Connected")
    expect(detail?.className).toContain("s02-pop-in")
    expect(detail?.querySelector(".bg-rx-emerald")).toBeTruthy()
  })

  it("moves the detail tile when a row is selected", () => {
    render(<IntegrationPicker integrations={ITEMS} defaultSelectedId="slack" />)
    fireEvent.click(screen.getByRole("button", { name: /Notion/ }))
    const detail = document.querySelector('[data-slot="integration-detail"]')
    expect(detail?.textContent).toContain("Notion")
    expect(detail?.textContent).toContain("Not connected")
    expect(screen.getByRole("button", { name: /Notion/ }).getAttribute("aria-pressed")).toBe(
      "true",
    )
  })

  it("filters by category chip and by search text", () => {
    render(<IntegrationPicker integrations={ITEMS} />)
    fireEvent.click(screen.getByRole("button", { name: "Docs" }))
    expect(screen.getByRole("button", { name: /Notion/ })).toBeTruthy()
    expect(screen.queryByText("Slack")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "All" }))
    const search = screen.getByPlaceholderText("Search integrations…")
    fireEvent.change(search, { target: { value: "zzz" } })
    expect(screen.getByText("No integrations match your search.")).toBeTruthy()
    expect(screen.getByText("No integrations match your search.").className).toContain(
      "s02-pop-in",
    )
  })

  it("keeps aria references resolvable in the example", () => {
    const { container } = render(<Example />)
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
})
