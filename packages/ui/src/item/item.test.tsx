import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Item, ItemActions, ItemContent, ItemDescription, ItemIcon, ItemMeta, ItemTitle } from "./item"
import Example from "./examples/item"

describe("Item", () => {
  it("renders its canonical example rows", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="item"]')).toHaveLength(3)
    expect(screen.getByText("retry-policy-spec.md")).toBeTruthy()
    expect(screen.getByText(/48 KB/)).toBeTruthy()
  })

  it("removes a row from its actions", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Remove release-assets" }))
    expect(screen.queryByText("release-assets")).toBeNull()
    expect(screen.getByText("retry-policy-spec.md")).toBeTruthy()
  })

  it("marks one row active, stays static under reduced motion and hands over", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    const active = container.querySelector('[data-slot="item"][data-active="true"]')
    expect(active?.textContent).toContain("retry-policy-spec.md")

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })

  it("renders slots with the requested variant and size", () => {
    const { container } = render(
      <Item variant="muted" size="sm">
        <ItemIcon>IC</ItemIcon>
        <ItemContent>
          <ItemTitle>Settings</ItemTitle>
          <ItemDescription>Workspace preferences</ItemDescription>
        </ItemContent>
        <ItemMeta>SYNCED</ItemMeta>
        <ItemActions>
          <button type="button">Open</button>
        </ItemActions>
      </Item>,
    )
    const root = container.querySelector('[data-slot="item"]')
    expect(root?.getAttribute("data-variant")).toBe("muted")
    expect(root?.getAttribute("data-size")).toBe("sm")
    expect(screen.getByRole("button", { name: "Open" })).toBeTruthy()
    expect(screen.getByText("SYNCED")).toBeTruthy()
  })
})
