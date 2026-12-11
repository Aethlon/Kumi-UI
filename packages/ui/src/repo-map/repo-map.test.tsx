/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RepoMap } from "./repo-map"
import Example from "./examples/repo-map"

const Story = () => <Example />

describe("repo-map", () => {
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

describe("repo-map interaction", () => {
  const files = [
    { path: "src/a.ts", lines: 120, agent: "Atlas", edited: true },
    { path: "src/b.ts", lines: 40 },
  ]

  it("tiles are 44px+ press targets and selection announces the file", () => {
    render(<RepoMap files={files} />)
    const tile = screen.getByRole("button", { name: /b\.ts/ })
    expect(tile.className).toContain("min-h-16")
    expect(tile.className).toContain("active:scale-[0.99]")
    expect(tile.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(tile)
    expect(tile.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("src/b.ts")).toBeTruthy()
  })

  it("controlled selectedPath drives the detail row", () => {
    render(<RepoMap files={files} selectedPath="src/a.ts" />)
    expect(screen.getByText(/ACTIVE: Atlas/)).toBeTruthy()
  })
})
