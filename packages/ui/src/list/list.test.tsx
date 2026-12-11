/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { List, ListItem } from "./list"
import Example from "./examples/list"

const Story = () => <Example />

describe("List interactions", () => {
  it("gives clickable rows a 44px target, press tint and an active marker", () => {
    const onClick = vi.fn()
    const { container } = render(
      <List>
        <ListItem title="Relay 0420" description="Primary uplink" active onClick={onClick} />
        <ListItem title="Settings" description="Workspace preferences" onClick={onClick} />
        <ListItem title="Read only" description="No action" />
      </List>,
    )
    expect(container.querySelector('[data-slot="list"]')?.className).toContain("s02-list-in")
    const activeRow = screen.getByRole("button", { name: /Relay 0420/ })
    expect(activeRow.className).toContain("min-h-11")
    expect(activeRow.className).toContain("hover:bg-muted/60")
    expect(activeRow.className).toContain("active:bg-accent")
    expect(activeRow.className).toContain("focus-visible:bg-muted/60")
    expect(activeRow.getAttribute("aria-current")).toBe("true")
    expect(activeRow.getAttribute("data-active")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))
    expect(onClick).toHaveBeenCalled()
    expect(screen.queryByRole("button", { name: /Read only/ })).toBeNull()
  })

  it("living example starts static under reduced motion and hands over on row select", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByRole("button", { name: /Relay 0420/ }).getAttribute("aria-current")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("button", { name: /Settings/ }).getAttribute("aria-current")).toBe("true")
    expect(screen.getByRole("button", { name: /Relay 0420/ }).getAttribute("aria-current")).toBeNull()
  })
})

describe("list", () => {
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
})
