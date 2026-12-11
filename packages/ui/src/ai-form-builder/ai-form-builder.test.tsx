import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AiFormBuilder } from "./ai-form-builder"
import Example from "./examples/ai-form-builder"

describe("AiFormBuilder", () => {
  it("renders the palette, title, and field count", () => {
    render(<AiFormBuilder title="Contact form" initialFields={[]} />)

    expect(screen.getByRole("heading", { name: "Contact form" })).toBeTruthy()
    for (const label of ["Text", "Email", "Number", "Select", "Toggle"]) {
      expect(screen.getByRole("button", { name: new RegExp(`^${label}$`, "i") })).toBeTruthy()
    }
    expect(screen.getByText("0 FIELDS")).toBeTruthy()
    expect(screen.getByText(/No fields yet/)).toBeTruthy()
  })

  it("appends a field to the preview when a palette button is clicked", () => {
    render(<AiFormBuilder initialFields={[]} />)

    fireEvent.click(screen.getByRole("button", { name: /^email$/i }))

    expect(screen.getByLabelText("Email field")).toBeTruthy()
    expect(screen.getByText("1 FIELD")).toBeTruthy()
  })

  it("removes a field row", () => {
    render(
      <AiFormBuilder
        initialFields={[{ kind: "text", label: "Full name", placeholder: "Jane Doe" }]}
      />,
    )

    expect(screen.getByLabelText("Full name")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove Full name" }))

    expect(screen.queryByLabelText("Full name")).toBeNull()
    expect(screen.getByText("0 FIELDS")).toBeTruthy()
  })

  it("appends the suggested set when Generate fields is clicked", () => {
    const onFieldsChange = vi.fn()
    render(<AiFormBuilder initialFields={[]} onFieldsChange={onFieldsChange} />)

    fireEvent.click(screen.getByRole("button", { name: "Generate fields" }))

    expect(screen.getByLabelText("Email address")).toBeTruthy()
    expect(screen.getByText("Plan")).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Notify me of updates" })).toBeTruthy()
    expect(screen.getByText("4 FIELDS")).toBeTruthy()
    expect(onFieldsChange).toHaveBeenCalledTimes(1)
    expect(onFieldsChange.mock.calls[0]?.[0]).toHaveLength(4)
  })

  it("stages field rows in and prints the toggle state word", () => {
    const { container } = render(
      <AiFormBuilder
        initialFields={[
          { kind: "text", label: "Full name", placeholder: "Jane Doe" },
          { kind: "toggle", label: "Notify me of updates" },
        ]}
      />,
    )
    const row = container.querySelector('[data-slot="ai-form-builder-field"]') as HTMLElement
    expect(row.className).toContain("s02-pop-in")
    expect(screen.getByText("OFF")).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "Notify me of updates" }))
    expect(screen.getByText("ON")).toBeTruthy()
    expect(container.querySelector('[data-slot="ai-form-builder-toggle-dot"]')?.className).toContain(
      "bg-rx-emerald",
    )
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(
      <AiFormBuilder
        initialFields={[
          { kind: "select", label: "Plan", options: ["Starter", "Team"] },
          { kind: "toggle", label: "Notify me of updates" },
        ]}
      />,
    )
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
