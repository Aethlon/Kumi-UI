import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Artifact } from "./artifact"
import Example from "./examples/artifact"

describe("artifact", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(screen.getByText("settings.tsx")).toBeTruthy()
    expect(screen.getByText("V3")).toBeTruthy()
  })

  it("renders title, version dot with printed version, and footer", () => {
    const { container } = render(
      <Artifact title="report.md" version="V2" footer="REVISION 2/3">
        <p>Generated summary</p>
      </Artifact>,
    )
    expect(screen.getByText("report.md")).toBeTruthy()
    expect(screen.getByText("V2")).toBeTruthy()
    expect(screen.getByText("REVISION 2/3")).toBeTruthy()
    expect(container.querySelector('[data-slot="artifact-version-dot"]')?.className).toContain(
      "bg-rx-violet",
    )
    const root = container.querySelector('[data-slot="artifact"]') as HTMLElement
    expect(root.className).toContain("s02-pop-in")
    expect(root.className).toContain("border-border/35")
  })

  it("example Apply button updates the printed readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(screen.getByText(/APPLIED V3/)).toBeTruthy()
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
