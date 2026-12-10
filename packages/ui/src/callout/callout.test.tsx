import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Callout } from "./callout"
import Example from "./examples/callout"

describe("Callout", () => {
  it("renders the tone icon, title and body copy", () => {
    const { container } = render(
      <Callout variant="warning" title="Certificate expires soon">
        Renew it before Friday.
      </Callout>,
    )
    expect(container.querySelector('[data-slot="callout-icon"]')).toBeTruthy()
    expect(screen.getByText("Certificate expires soon")).toBeTruthy()
    expect(screen.getByText("Renew it before Friday.")).toBeTruthy()
  })

  it("suppresses the glyph when icon is null", () => {
    const { container } = render(
      <Callout variant="info" icon={null}>
        No glyph here.
      </Callout>,
    )
    expect(container.querySelector('[data-slot="callout-icon"]')).toBeNull()
  })

  it("dismisses itself and stays gone until restored in the example", () => {
    render(<Example />)
    expect(screen.getByText("Indexing is incremental")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss callout" }))
    expect(screen.queryByText("Indexing is incremental")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Restore callout" }))
    expect(screen.getByText("Indexing is incremental")).toBeTruthy()
  })

  it("switches tone in the example", () => {
    render(<Example />)
    expect(screen.getByText("Tone info")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "warning" }))
    expect(screen.getByText("Tone warning")).toBeTruthy()
    expect(screen.getByText("Certificate expires soon")).toBeTruthy()
  })
})
