/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { fireEvent, screen } from "@testing-library/react"

import { EnvViewer } from "./env-viewer"
import Example from "./examples/env-viewer"

const Story = () => <Example />

describe("env-viewer", () => {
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

  it("masks secrets by default and reveals them with aria-pressed state", () => {
    render(
      <EnvViewer
        variables={[
          { key: "APP_URL", value: "https://api.kumi.dev" },
          { key: "API_KEY", value: "sk-live-123456", secret: true },
        ]}
      />,
    )
    expect(screen.queryByText("sk-live-123456")).toBeNull()
    expect(screen.getByText("secret")).toBeTruthy()
    const reveal = screen.getByRole("button", { name: "Reveal API_KEY" })
    expect(reveal.className).toContain("min-h-11")
    expect(reveal.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(reveal)
    expect(screen.getByText("sk-live-123456")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Hide API_KEY" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Hide API_KEY" }))
    expect(screen.queryByText("sk-live-123456")).toBeNull()
  })
})
