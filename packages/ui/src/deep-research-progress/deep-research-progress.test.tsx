import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DeepResearchProgress } from "./deep-research-progress"
import Example from "./examples/deep-research-progress"

const SOURCES = [
  { id: "s1", title: "AWS backoff", host: "docs.aws" },
  { id: "s2", title: "Trace spans", host: "otel.local" },
]
const SECTIONS = [
  { id: "sec1", title: "Timeline", status: "done" as const, sourceIds: ["s2"] },
  { id: "sec2", title: "Jitter", status: "writing" as const, sourceIds: ["s1"] },
]

describe("DeepResearchProgress", () => {
  it("renders its canonical example with resolvable aria references", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="deep-research-progress"]')).toBeTruthy()
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"]) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(container.querySelector(`#${id}`) ?? document.getElementById(id)).toBeTruthy()
        }
      }
    }
  })

  it("filters cited sections when a source is toggled", () => {
    const { container } = render(
      <DeepResearchProgress sources={SOURCES} sections={SECTIONS} showTelemetry={false} />,
    )
    const sectionRow = () => container.querySelectorAll(".grid.gap-2.pt-2")[1]?.children ?? []
    // s1 is selected by default: sec2 is fed, sec1 is dimmed.
    expect((sectionRow()[0] as HTMLElement).className).toContain("opacity-35")
    expect((sectionRow()[1] as HTMLElement).className).toContain("bg-muted/70")

    fireEvent.click(screen.getByRole("button", { name: /Trace spans/ }))
    expect(screen.getByRole("button", { name: /Trace spans/ }).getAttribute("aria-pressed")).toBe("true")
    expect((sectionRow()[0] as HTMLElement).className).not.toContain("opacity-35")

    fireEvent.click(screen.getByRole("button", { name: /Trace spans/ }))
    expect(screen.getByRole("button", { name: /Trace spans/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("fades source-to-section connectors in once on mount", () => {
    const { container } = render(
      <DeepResearchProgress sources={SOURCES} sections={SECTIONS} showTelemetry={false} />,
    )
    expect(container.querySelector("svg.s02-list-in")).toBeTruthy()
    const path = container.querySelector("svg.s02-list-in path") as SVGPathElement
    expect(path.getAttribute("class")).toContain("transition-[opacity,stroke-width]")
    expect(path.getAttribute("class")).toContain("motion-reduce:transition-none")
  })

  it("keeps touch targets 44px and the graph scroll contained", () => {
    const { container } = render(<DeepResearchProgress sources={SOURCES} sections={SECTIONS} />)
    const source = screen.getByRole("button", { name: /AWS backoff/ }) as HTMLElement
    expect(source.style.height).toBe("44px")
    expect(source.className).toContain("active:scale-[0.98]")
    expect(source.className).toContain("focus-visible:ring-3")
    const scroller = container.querySelector(".overflow-x-auto") as HTMLElement
    expect(scroller.className).toContain("overscroll-x-contain")
  })
})
