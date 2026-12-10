import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Prose } from "./prose"
import Example from "./examples/prose"

describe("Prose", () => {
  it("styles markdown-ish children inside the scope", () => {
    const { container } = render(
      <Prose>
        <h2>Heading</h2>
        <p>
          Paragraph with <code>code</code>
        </p>
      </Prose>,
    )
    const scope = container.querySelector('[data-slot="prose"]') as HTMLElement
    expect(scope).toBeTruthy()
    expect(scope.className).toContain("[&_p]:text-muted-foreground")
    expect(screen.getByText("Heading")).toBeTruthy()
  })

  it("switches type size from the example toggles", () => {
    render(<Example />)
    expect(screen.getByText("TYPE DEFAULT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "lg" }))
    expect(screen.getByText("TYPE LG")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "sm" }))
    expect(screen.getByText("TYPE SM")).toBeTruthy()
  })
})
