import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ActionRow } from "./action-row"
import { actionRowVariants } from "./action-row.variants"
import Example from "./examples/action-row"

describe("ActionRow", () => {
  it("renders leading status opposite the actions", () => {
    const { container } = render(
      <ActionRow leading={<span>Unsaved changes</span>}>
        <button type="button">Discard</button>
        <button type="button">Save</button>
      </ActionRow>,
    )
    const root = container.querySelector('[data-slot="action-row"]')
    expect(root?.className).toContain("border-border/35")
    expect(root?.className).toContain("flex-col")
    expect(container.querySelector('[data-slot="action-row-leading"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="action-row-actions"]')).toBeTruthy()
    expect(screen.getByText("Unsaved changes")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy()
  })

  it("omits the leading slot when not given", () => {
    const { container } = render(
      <ActionRow align="end">
        <button type="button">Only actions</button>
      </ActionRow>,
    )
    expect(container.querySelector('[data-slot="action-row-leading"]')).toBeNull()
    expect(screen.getByRole("button", { name: "Only actions" })).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(actionRowVariants({ variant: "boxed" })).toContain("rounded-lg")
    expect(actionRowVariants({ align: "start" })).toContain("sm:justify-start")
  })
})

describe("ActionRowExample", () => {
  it("updates the leading status when actions are clicked", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }))
    expect(screen.getAllByText(/Saved - 08:42/).length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Boxed" }))
    expect(screen.getByText(/Status:/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Discard" }))
    expect(screen.getAllByText(/Discarded/).length).toBeGreaterThan(0)
  })
})
