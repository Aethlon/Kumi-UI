/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GenerativeForm } from "./generative-form"
import Example from "./examples/generative-form"

const Story = () => <Example />

describe("generative-form", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("announces submission with a printed status and clears it on edit", () => {
    const onSubmit = vi.fn()
    render(
      <GenerativeForm
        submitLabel="Save channels"
        fields={[
          { name: "name", label: "Channel name", type: "text", defaultValue: "RELAY-0420" },
          { name: "telemetry", label: "Telemetry", type: "switch", defaultValue: true },
        ]}
        onSubmit={onSubmit}
      />,
    )
    expect(screen.queryByRole("status")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Save channels" }))
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: "RELAY-0420" }))
    expect(screen.getByRole("status").textContent).toContain("Submitted")

    // Switch state is printed, never colour alone.
    expect(screen.getByText("On")).toBeTruthy()
    fireEvent.change(screen.getByDisplayValue("RELAY-0420"), { target: { value: "RELAY-9999" } })
    expect(screen.queryByRole("status")).toBeNull()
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
